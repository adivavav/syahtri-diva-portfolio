import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

try {
  console.log("\n=== Pengaturan Akun Admin Portofolio Syahtri Diva ===\n");
  const username = (await rl.question("Masukkan username admin (min. 3 karakter): ")).trim();
  if (username.length < 3) {
    console.error("Username minimal 3 karakter.");
    process.exit(1);
  }

  const password = await rl.question("Masukkan password admin (min. 10 karakter): ");
  if (password.length < 10) {
    console.error("Password minimal 10 karakter agar aman.");
    process.exit(1);
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  const passwordHash = `scrypt$${salt}$${derived}`;
  const sessionSecret = crypto.randomBytes(32).toString("hex");

  const envPath = path.join(process.cwd(), ".env.local");
  const existing = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
  const lines = existing
    .split(/\r?\n/)
    .filter(
      (line) =>
        line.trim() &&
        !line.startsWith("ADMIN_USERNAME=") &&
        !line.startsWith("ADMIN_PASSWORD_HASH=") &&
        !line.startsWith("ADMIN_SESSION_SECRET=")
    );

  lines.push(`ADMIN_USERNAME=${username}`);
  lines.push(`ADMIN_PASSWORD_HASH=${passwordHash}`);
  lines.push(`ADMIN_SESSION_SECRET=${sessionSecret}`);

  fs.writeFileSync(envPath, `${lines.join("\n")}\n`, { mode: 0o600 });

  console.log("\nBerhasil disimpan ke .env.local (terlindungi oleh .gitignore).");
  console.log("\nSalin 3 Environment Variables berikut ke Vercel -> Settings -> Environment Variables:");
  console.log(`ADMIN_USERNAME=${username}`);
  console.log(`ADMIN_PASSWORD_HASH=${passwordHash}`);
  console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`);
  console.log("\nJangan pernah membagikan nilai di atas kepada siapa pun.\n");
} finally {
  rl.close();
}
