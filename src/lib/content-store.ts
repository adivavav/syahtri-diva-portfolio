import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { projectCaseStudies, type ProjectCaseStudy } from "@/data/caseStudies";
import { portfolioData, type PortfolioData } from "@/data/portfolio";

export type PortfolioStateData = PortfolioData;
export type CaseStudiesMap = Record<string, ProjectCaseStudy>;

export interface StoredPortfolioBundle {
  portfolio: PortfolioStateData;
  caseStudies: CaseStudiesMap;
  updatedAt: string | null;
  storageMode: "turso" | "sqlite" | "static-fallback";
}

export interface StoredMediaAsset {
  id: string;
  mimeType: string;
  buffer: Buffer;
}

interface TursoArg {
  type: "text" | "integer";
  value: string;
}

function getTursoConfig(): { url: string; token: string } | null {
  const rawUrl = process.env.TURSO_DATABASE_URL?.trim();
  const token = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!rawUrl || !token) return null;

  const httpsUrl = rawUrl.replace(/^libsql:\/\//i, "https://").replace(/\/+$/, "");
  return { url: `${httpsUrl}/v2/pipeline`, token };
}

async function tursoExecute(
  sql: string,
  args: TursoArg[] = [],
  options?: { fresh?: boolean }
) {
  const cfg = getTursoConfig();
  if (!cfg) throw new Error("Turso not configured");

  const fetchOptions: RequestInit & { next?: { revalidate?: number } } = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      requests: [
        { type: "execute", stmt: { sql, args } },
        { type: "close" },
      ],
    }),
    signal: AbortSignal.timeout(2500),
  };

  if (options?.fresh) {
    fetchOptions.cache = "no-store";
  } else {
    fetchOptions.next = { revalidate: 3600 };
  }

  const response = await fetch(cfg.url, fetchOptions);

  if (!response.ok) {
    throw new Error(`Turso HTTP ${response.status}`);
  }

  const json = (await response.json()) as {
    results?: Array<{
      type: string;
      response?: {
        result?: {
          cols?: Array<{ name: string }>;
          rows?: Array<Array<{ type: string; value?: string | null }>>;
        };
      };
      error?: { message: string };
    }>;
  };

  const first = json.results?.[0];
  if (!first || first.type === "error") {
    throw new Error(first?.error?.message || "Turso query failed");
  }

  const cols = first.response?.result?.cols ?? [];
  const rows = first.response?.result?.rows ?? [];
  return rows.map((row) => {
    const obj: Record<string, string | null> = {};
    cols.forEach((col, idx) => {
      obj[col.name] = row[idx]?.value ?? null;
    });
    return obj;
  });
}

let tursoReady = false;
async function ensureTursoSchema() {
  if (tursoReady) return;
  await tursoExecute(
    `
    CREATE TABLE IF NOT EXISTS portfolio_state (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `,
    [],
    { fresh: true }
  );
  await tursoExecute(
    `
    CREATE TABLE IF NOT EXISTS media_assets (
      id TEXT PRIMARY KEY,
      mime_type TEXT NOT NULL,
      data_base64 TEXT NOT NULL,
      byte_size INTEGER NOT NULL,
      created_at TEXT NOT NULL
    )
  `,
    [],
    { fresh: true }
  );
  tursoReady = true;
}

type SqliteDb = {
  exec: (sql: string) => void;
  prepare: (sql: string) => {
    get: (...args: unknown[]) => Record<string, unknown> | undefined;
    run: (...args: unknown[]) => void;
  };
};

let sqliteInstance: SqliteDb | null = null;
async function getLocalSqlite(): Promise<SqliteDb | null> {
  if (process.env.VERCEL) return null;
  if (sqliteInstance) return sqliteInstance;
  try {
    const dataDir = path.join(process.cwd(), ".portfolio-data");
    fs.mkdirSync(dataDir, { recursive: true });
    const dbPath = path.join(dataDir, "portfolio.sqlite");
    const sqliteModule = await import("node:sqlite");
    const db = new sqliteModule.DatabaseSync(dbPath) as unknown as SqliteDb;
    db.exec(`
      CREATE TABLE IF NOT EXISTS portfolio_state (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS media_assets (
        id TEXT PRIMARY KEY,
        mime_type TEXT NOT NULL,
        data_base64 TEXT NOT NULL,
        byte_size INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    sqliteInstance = db;
    return db;
  } catch {
    return null;
  }
}

function hydratePortfolio(raw: PortfolioStateData): PortfolioStateData {
  return {
    ...portfolioData,
    ...raw,
    experiences:
      Array.isArray(raw.experiences) && raw.experiences.length > 0
        ? raw.experiences
        : portfolioData.experiences,
  };
}

export async function readPortfolioBundle(options?: {
  fresh?: boolean;
}): Promise<StoredPortfolioBundle> {
  const turso = getTursoConfig();
  if (turso) {
    try {
      const rows = await tursoExecute(
        "SELECT key, value, updated_at FROM portfolio_state WHERE key IN ('portfolio', 'caseStudies')",
        [],
        { fresh: options?.fresh }
      );
      const map = new Map(rows.map((r) => [r.key, r]));
      const pRow = map.get("portfolio");
      const cRow = map.get("caseStudies");
      return {
        portfolio: pRow?.value
          ? hydratePortfolio(JSON.parse(pRow.value) as PortfolioStateData)
          : portfolioData,
        caseStudies: cRow?.value
          ? (JSON.parse(cRow.value) as CaseStudiesMap)
          : projectCaseStudies,
        updatedAt: pRow?.updated_at ?? cRow?.updated_at ?? null,
        storageMode: "turso",
      };
    } catch {
      return {
        portfolio: portfolioData,
        caseStudies: projectCaseStudies,
        updatedAt: null,
        storageMode: "static-fallback",
      };
    }
  }

  const db = await getLocalSqlite();
  if (db) {
    try {
      const pRow = db
        .prepare("SELECT value, updated_at FROM portfolio_state WHERE key = ?")
        .get("portfolio") as { value?: string; updated_at?: string } | undefined;
      const cRow = db
        .prepare("SELECT value, updated_at FROM portfolio_state WHERE key = ?")
        .get("caseStudies") as { value?: string; updated_at?: string } | undefined;

      return {
        portfolio: pRow?.value
          ? hydratePortfolio(JSON.parse(pRow.value) as PortfolioStateData)
          : portfolioData,
        caseStudies: cRow?.value
          ? (JSON.parse(cRow.value) as CaseStudiesMap)
          : projectCaseStudies,
        updatedAt: pRow?.updated_at ?? cRow?.updated_at ?? null,
        storageMode: "sqlite",
      };
    } catch {
      // Fallback safely to static seed data
    }
  }

  return {
    portfolio: portfolioData,
    caseStudies: projectCaseStudies,
    updatedAt: null,
    storageMode: "static-fallback",
  };
}

export async function writePortfolioBundle(
  portfolio: PortfolioStateData,
  caseStudies: CaseStudiesMap
): Promise<{ updatedAt: string; storageMode: "turso" | "sqlite" }> {
  const now = new Date().toISOString();
  const portfolioJson = JSON.stringify(portfolio);
  const caseStudiesJson = JSON.stringify(caseStudies);

  if (getTursoConfig()) {
    await ensureTursoSchema();
    await tursoExecute(
      "INSERT INTO portfolio_state (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
      [
        { type: "text", value: "portfolio" },
        { type: "text", value: portfolioJson },
        { type: "text", value: now },
      ],
      { fresh: true }
    );
    await tursoExecute(
      "INSERT INTO portfolio_state (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
      [
        { type: "text", value: "caseStudies" },
        { type: "text", value: caseStudiesJson },
        { type: "text", value: now },
      ],
      { fresh: true }
    );
    return { updatedAt: now, storageMode: "turso" };
  }

  const db = await getLocalSqlite();
  if (!db) {
    throw new Error(
      "Penyimpanan lokal read-only. Tambahkan TURSO_DATABASE_URL dan TURSO_AUTH_TOKEN di Environment Variables Vercel."
    );
  }

  const stmt = db.prepare(
    "INSERT INTO portfolio_state (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
  );
  stmt.run("portfolio", portfolioJson, now);
  stmt.run("caseStudies", caseStudiesJson, now);
  return { updatedAt: now, storageMode: "sqlite" };
}

export async function saveMediaAsset(
  mimeType: string,
  buffer: Buffer
): Promise<{ id: string; url: string; byteSize: number }> {
  const id = crypto.randomUUID();
  const base64 = buffer.toString("base64");
  const now = new Date().toISOString();

  if (getTursoConfig()) {
    await ensureTursoSchema();
    await tursoExecute(
      "INSERT INTO media_assets (id, mime_type, data_base64, byte_size, created_at) VALUES (?, ?, ?, ?, ?)",
      [
        { type: "text", value: id },
        { type: "text", value: mimeType },
        { type: "text", value: base64 },
        { type: "integer", value: String(buffer.length) },
        { type: "text", value: now },
      ],
      { fresh: true }
    );
    return { id, url: `/api/media/${id}`, byteSize: buffer.length };
  }

  const db = await getLocalSqlite();
  if (!db) {
    throw new Error(
      "Upload gagal: tambahkan TURSO_DATABASE_URL dan TURSO_AUTH_TOKEN di Environment Variables Vercel."
    );
  }

  db.prepare(
    "INSERT INTO media_assets (id, mime_type, data_base64, byte_size, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(id, mimeType, base64, buffer.length, now);

  return { id, url: `/api/media/${id}`, byteSize: buffer.length };
}

export async function readMediaAsset(id: string): Promise<StoredMediaAsset | null> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return null;
  }

  if (getTursoConfig()) {
    try {
      await ensureTursoSchema();
      const rows = await tursoExecute(
        "SELECT id, mime_type, data_base64 FROM media_assets WHERE id = ? LIMIT 1",
        [{ type: "text", value: id }]
      );
      const row = rows[0];
      if (!row?.mime_type || !row?.data_base64) return null;
      return {
        id,
        mimeType: row.mime_type,
        buffer: Buffer.from(row.data_base64, "base64"),
      };
    } catch {
      return null;
    }
  }

  const db = await getLocalSqlite();
  if (!db) return null;

  const row = db
    .prepare("SELECT id, mime_type, data_base64 FROM media_assets WHERE id = ? LIMIT 1")
    .get(id) as { mime_type?: string; data_base64?: string } | undefined;

  if (!row?.mime_type || !row?.data_base64) return null;
  return {
    id,
    mimeType: row.mime_type,
    buffer: Buffer.from(row.data_base64, "base64"),
  };
}
