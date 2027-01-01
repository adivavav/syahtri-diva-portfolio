"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Lang, ProjectItem } from "@/data/portfolio";

interface DeviceDemo3DProps {
  project: ProjectItem;
  lang: Lang;
  playing: boolean;
  expanded?: boolean;
  restartNonce?: number;
}

function createRoundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const radius = Math.min(r, w / 2, h / 2);
  s.moveTo(x + radius, y);
  s.lineTo(x + w - radius, y);
  s.quadraticCurveTo(x + w, y, x + w, y + radius);
  s.lineTo(x + w, y + h - radius);
  s.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  s.lineTo(x + radius, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

function createExtrudedSlab(
  w: number,
  h: number,
  d: number,
  r: number,
  bevel = 0.02
) {
  const shape = createRoundedRectShape(
    Math.max(0.04, w - bevel * 2),
    Math.max(0.04, h - bevel * 2),
    Math.max(0.01, r - bevel)
  );
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.002, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function buildDeviceEnvironment(renderer: THREE.WebGLRenderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x6b7790);
  const planeGeo = new THREE.PlaneGeometry(1, 1);
  const mats: THREE.Material[] = [];

  const addPanel = (
    color: number,
    pos: [number, number, number],
    scale: [number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
    });
    mats.push(mat);
    const mesh = new THREE.Mesh(planeGeo, mat);
    mesh.position.set(...pos);
    mesh.scale.set(scale[0], scale[1], 1);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  };

  addPanel(0xffffff, [4, 7, 6], [12, 6]);
  addPanel(0xc8dcff, [-7, 3, 5], [6, 12]);
  addPanel(0xeef4ff, [7, 1, 5], [5, 10]);
  addPanel(0x6c89e8, [0, 5, -7], [12, 5]);
  addPanel(0x2a3345, [0, -7, 1], [16, 10]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  planeGeo.dispose();
  mats.forEach((m) => m.dispose());
  return target;
}

function drawRounded(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

// Render Full-HD (1920x1080) crisp static preview onto the 3D Studio Monitor screen
function drawMonitorScreen(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | null,
  project: ProjectItem
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.fillStyle = "#F4F7FC";
  ctx.fillRect(0, 0, w, h);

  // Slim crisp macOS browser bar
  const barH = 54;
  ctx.fillStyle = "#E6ECF5";
  ctx.fillRect(0, 0, w, barH);
  const dotR = 8;
  const dotY = barH / 2;
  [
    { x: 28, c: "#EF4444" },
    { x: 54, c: "#F59E0B" },
    { x: 80, c: "#22C55E" },
  ].forEach((d) => {
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.arc(d.x, dotY, dotR, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#FFFFFF";
  drawRounded(ctx, w * 0.28, 10, w * 0.44, barH - 20, 14);
  ctx.fill();
  ctx.fillStyle = "#334155";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(project.title.toLowerCase() + ".app", w / 2, barH / 2 + 1);

  const viewY = barH;
  const viewH = h - barH;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, viewY, w, viewH);
  ctx.clip();

  if (img && img.naturalWidth > 0) {
    // Cover-fit cleanly from the top so every heading, nav, and UI card stays razor-sharp
    const scale = Math.max(w / img.naturalWidth, viewH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const ox = (w - drawW) * 0.5;
    ctx.drawImage(img, ox, viewY, drawW, drawH);
  } else {
    ctx.fillStyle = "#1E293B";
    ctx.font = "700 44px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(project.title, w / 2, viewY + viewH / 2);
  }
  ctx.restore();
}

// Render high-DPI (720x1440) crisp mobile web preview onto the companion 3D Smartphone
function drawMobileWebScreen(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | null,
  project: ProjectItem
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.fillStyle = "#F4F7FC";
  ctx.fillRect(0, 0, w, h);

  // Mobile status bar + Dynamic Island
  ctx.fillStyle = "#181B20";
  ctx.font = "700 30px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("9:41", 48, 70);
  ctx.fillStyle = "#0B0E14";
  drawRounded(ctx, w / 2 - 92, 32, 184, 48, 24);
  ctx.fill();

  // Slim mobile URL bar
  ctx.fillStyle = "#E6ECF5";
  drawRounded(ctx, 32, 102, w - 64, 58, 20);
  ctx.fill();
  ctx.fillStyle = "#334155";
  ctx.font = "600 24px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(project.title.toLowerCase() + ".app", w / 2, 132);

  const viewY = 178;
  const viewH = h - viewY - 76;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, viewY, w, viewH);
  ctx.clip();

  if (img && img.naturalWidth > 0) {
    // Fit cleanly with high clarity focusing on the primary mobile viewport area
    const scale = Math.max(w / img.naturalWidth, viewH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const ox = (w - drawW) * 0.5;
    ctx.drawImage(img, ox, viewY, drawW, drawH);
  } else {
    ctx.fillStyle = "#1E293B";
    ctx.font = "700 42px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(project.title, w / 2, viewY + viewH / 2);
  }
  ctx.restore();

  // Clean mobile home indicator bar
  ctx.fillStyle = "#F4F7FC";
  ctx.fillRect(0, h - 76, w, 76);
  ctx.fillStyle = "#1F232A";
  drawRounded(ctx, w / 2 - 110, h - 38, 220, 12, 6);
  ctx.fill();
}

// Render high-DPI (720x1440) crisp Android UI onto the 3D Smartphone screen
function drawAndroidScreen(
  canvas: HTMLCanvasElement,
  project: ProjectItem,
  lang: Lang
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const en = lang === "en";
  const isGrocerly = project.id === "grocerly";

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.fillStyle = "#F5F7FC";
  ctx.fillRect(0, 0, w, h);

  // Status bar + Dynamic Island
  ctx.fillStyle = "#181B20";
  ctx.font = "700 30px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("9:41", 48, 72);
  ctx.fillStyle = "#0B0E14";
  drawRounded(ctx, w / 2 - 96, 34, 192, 50, 25);
  ctx.fill();

  // Header
  ctx.fillStyle = "#2C40A8";
  ctx.font = "800 28px system-ui, -apple-system, sans-serif";
  ctx.fillText(project.title.toUpperCase(), 48, 160);

  ctx.fillStyle = "#181B20";
  ctx.font = "800 52px system-ui, -apple-system, sans-serif";
  const heading = isGrocerly
    ? en
      ? "Shopping List"
      : "Daftar Belanja"
    : en
      ? "Priority Notes"
      : "Catatan Prioritas";
  ctx.fillText(heading, 48, 228);

  if (isGrocerly) {
    const rows = [
      {
        name: en ? "Fresh Vegetables" : "Sayur & Buah",
        meta: en ? "3 items · Checked" : "3 item · Selesai",
        done: true,
      },
      {
        name: en ? "Daily Groceries" : "Bahan Pokok",
        meta: en ? "5 items · Checked" : "5 item · Selesai",
        done: true,
      },
      {
        name: en ? "Household Items" : "Kebutuhan Rumah",
        meta: en ? "2 items · Pending" : "2 item · Belum",
        done: false,
      },
      {
        name: en ? "Snacks & Drinks" : "Minuman & Camilan",
        meta: en ? "4 items · Pending" : "4 item · Belum",
        done: false,
      },
    ];
    rows.forEach((row, i) => {
      const y = 284 + i * 164;
      ctx.fillStyle = "#FFFFFF";
      drawRounded(ctx, 40, y, w - 80, 136, 28);
      ctx.fill();
      ctx.strokeStyle = "rgba(24,27,32,0.1)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = row.done ? "#2C40A8" : "#CBD5E1";
      ctx.beginPath();
      ctx.arc(98, y + 68, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#181B20";
      ctx.font = "700 34px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(row.name, 146, y + 64);

      ctx.fillStyle = "#475569";
      ctx.font = "500 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(row.meta, 146, y + 102);
    });

    // Budget progress summary card
    ctx.fillStyle = "#FFFFFF";
    drawRounded(ctx, 40, 960, w - 80, 210, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(24,27,32,0.1)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#181B20";
    ctx.font = "700 30px system-ui, -apple-system, sans-serif";
    ctx.fillText(en ? "Local SQLite Insights" : "Ringkasan Room SQLite", 72, 1020);

    ctx.fillStyle = "#E6EBF8";
    drawRounded(ctx, 72, 1054, w - 144, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#2C40A8";
    drawRounded(ctx, 72, 1054, (w - 144) * 0.72, 34, 17);
    ctx.fill();

    ctx.fillStyle = "#475569";
    ctx.font = "500 24px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      en ? "Saved offline directly on device" : "Tersimpan lokal langsung di perangkat",
      72,
      1132
    );
  } else {
    const notes = [
      {
        label: en ? "High Priority" : "Prioritas Tinggi",
        title: en ? "Project Sprint Review" : "Review Tugas Akhir",
        desc: en ? "Finalize UI flow & SQLite sync" : "Finalisasi alur UI & penyimpanan lokal",
        color: "#A9351E",
      },
      {
        label: en ? "Medium Priority" : "Prioritas Sedang",
        title: en ? "Database Schema Notes" : "Catatan Skema Database",
        desc: en ? "Review table relations & indexes" : "Cek relasi tabel & indeks kueri",
        color: "#2C40A8",
      },
      {
        label: en ? "Normal Note" : "Catatan Biasa",
        title: en ? "Weekly Study Plan" : "Rencana Belajar Mingguan",
        desc: en ? "Kotlin coroutines & XML layouts" : "Kotlin Android SDK & tata letak XML",
        color: "#3B4454",
      },
    ];
    notes.forEach((n, i) => {
      const y = 290 + i * 244;
      ctx.fillStyle = "#FFFFFF";
      drawRounded(ctx, 40, y, w - 80, 214, 28);
      ctx.fill();
      ctx.strokeStyle = "rgba(24,27,32,0.1)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = n.color;
      drawRounded(ctx, 72, y + 32, 240, 44, 22);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(n.label, 96, y + 62);

      ctx.fillStyle = "#181B20";
      ctx.font = "700 34px system-ui, -apple-system, sans-serif";
      ctx.fillText(n.title, 72, y + 126);

      ctx.fillStyle = "#475569";
      ctx.font = "500 25px system-ui, -apple-system, sans-serif";
      ctx.fillText(n.desc, 72, y + 170);
    });
  }

  // Bottom Android pill indicator
  ctx.fillStyle = "#1F232A";
  drawRounded(ctx, 40, h - 148, w - 80, 84, 24);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 28px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(project.technologies.slice(0, 3).join(" · "), w / 2, h - 96);
}

export default function DeviceDemo3D({
  project,
  lang,
  playing,
  expanded = false,
  restartNonce = 0,
}: DeviceDemo3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playingRef = useRef(playing);
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const syncPlaybackRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    playingRef.current = playing;
    syncPlaybackRef.current?.();
  }, [playing]);

  useEffect(() => {
    if (restartNonce <= 0) return;
    videoRefs.current.forEach((v) => {
      try {
        v.currentTime = 0;
        if (playingRef.current) v.play().catch(() => {});
      } catch {
        // ignore seek error before metadata loads
      }
    });
  }, [restartNonce]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = false;

    const dom = renderer.domElement;
    dom.className = "block h-full w-full";
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const envTarget = buildDeviceEnvironment(renderer);
    scene.environment = envTarget.texture;

    const layout = project.demoDevices;
    const hasMonitor = layout === "monitor" || layout === "monitor-and-phone";
    const hasPhone = layout === "phone" || layout === "monitor-and-phone";
    const isDual = layout === "monitor-and-phone";
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);

    // Sculpted 3-point studio lighting for crisp 3D metallic depth
    const hemi = new THREE.HemisphereLight(0xffffff, 0x566480, 0.9);
    const keyLight = new THREE.DirectionalLight(0xfff8f0, 2.2);
    keyLight.position.set(4.6, 6.2, 5.6);
    keyLight.castShadow = false;

    const rimLight = new THREE.DirectionalLight(0x7c9bff, 1.5);
    rimLight.position.set(-4.8, 3.2, -4.5);
    const fillLight = new THREE.DirectionalLight(0xdbe7ff, 0.72);
    fillLight.position.set(-4.0, 1.0, 4.0);
    scene.add(hemi, keyLight, rimLight, fillLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Brushed Space-Silver Studio Display & Titanium Phone materials
    const aluminumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4dce9,
        metalness: 0.78,
        roughness: 0.24,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
      })
    );
    const aluminumDarkMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x9aa6bc,
        metalness: 0.82,
        roughness: 0.28,
      })
    );
    const titaniumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x2a3140,
        metalness: 0.86,
        roughness: 0.22,
        clearcoat: 0.45,
      })
    );
    const glassBezelMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0d1017,
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      })
    );
    const lensMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x14213d,
        metalness: 0.4,
        roughness: 0.08,
        clearcoat: 1,
      })
    );

    const configureCrispTexture = <T extends THREE.Texture>(tex: T): T => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAnisotropy;
      return tex;
    };

    // Optional real HTML5 <video> textures when project.demoVideo / demoMobileVideo are provided
    const activeVideos: HTMLVideoElement[] = [];
    let videoEl: HTMLVideoElement | null = null;
    let videoTexture: THREE.VideoTexture | null = null;
    if (project.demoVideo) {
      videoEl = document.createElement("video");
      videoEl.src = project.demoVideo;
      videoEl.preload = "metadata";
      videoEl.muted = true;
      videoEl.loop = true;
      videoEl.playsInline = true;
      videoEl.crossOrigin = "anonymous";
      activeVideos.push(videoEl);
      videoTexture = configureCrispTexture(
        track(new THREE.VideoTexture(videoEl))
      );
    }

    let mobileVideoEl: HTMLVideoElement | null = null;
    let mobileVideoTexture: THREE.VideoTexture | null = null;
    if (project.demoMobileVideo) {
      mobileVideoEl = document.createElement("video");
      mobileVideoEl.src = project.demoMobileVideo;
      mobileVideoEl.preload = "metadata";
      mobileVideoEl.muted = true;
      mobileVideoEl.loop = true;
      mobileVideoEl.playsInline = true;
      mobileVideoEl.crossOrigin = "anonymous";
      activeVideos.push(mobileVideoEl);
      mobileVideoTexture = configureCrispTexture(
        track(new THREE.VideoTexture(mobileVideoEl))
      );
    }
    videoRefs.current = activeVideos;

    // Full-HD (1920x1080) monitor canvas & high-DPI (720x1440) phone canvas
    // Uses real-app first-frame .webp poster while video buffers (never a collage mockup-inside-mockup)
    const monitorCanvas = document.createElement("canvas");
    monitorCanvas.width = 1920;
    monitorCanvas.height = 1080;
    const monitorTexture = configureCrispTexture(
      track(new THREE.CanvasTexture(monitorCanvas))
    );

    const phoneCanvas = document.createElement("canvas");
    phoneCanvas.width = 720;
    phoneCanvas.height = 1440;
    const phoneTexture = configureCrispTexture(
      track(new THREE.CanvasTexture(phoneCanvas))
    );

    const desktopPosterSrc = project.demoPoster ?? project.image?.src;
    if (desktopPosterSrc && hasMonitor) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (project.demoPoster) {
          const ctx = monitorCanvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, monitorCanvas.width, monitorCanvas.height);
          }
        } else {
          drawMonitorScreen(monitorCanvas, img, project);
        }
        monitorTexture.needsUpdate = true;
      };
      img.src = desktopPosterSrc;
    }

    const mobilePosterSrc =
      project.demoMobilePoster ??
      (project.category === "android" ? project.demoPoster : undefined) ??
      project.image?.src;
    if (mobilePosterSrc && hasPhone) {
      const mImg = new Image();
      mImg.decoding = "async";
      mImg.onload = () => {
        if (project.demoMobilePoster || (project.category === "android" && project.demoPoster)) {
          const ctx = phoneCanvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(mImg, 0, 0, phoneCanvas.width, phoneCanvas.height);
          }
        } else if (project.category === "web") {
          drawMobileWebScreen(phoneCanvas, mImg, project);
        }
        phoneTexture.needsUpdate = true;
      };
      mImg.src = mobilePosterSrc;
    }
    if (hasMonitor) {
      drawMonitorScreen(monitorCanvas, null, project);
      monitorTexture.needsUpdate = true;
    }
    if (hasPhone) {
      if (project.category === "web") {
        drawMobileWebScreen(phoneCanvas, null, project);
      } else {
        drawAndroidScreen(phoneCanvas, project, lang);
      }
      phoneTexture.needsUpdate = true;
    }

    const addTo = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      rx = 0,
      ry = 0,
      shadows = true
    ) => {
      const mesh = new THREE.Mesh(track(geo), mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, 0);
      mesh.castShadow = shadows;
      mesh.receiveShadow = shadows;
      parent.add(mesh);
      return mesh;
    };

    const buildPhone = (screenTex: THREE.Texture, scale: number) => {
      const phone = new THREE.Group();
      const pw = 1.08 * scale;
      const ph = 2.18 * scale;
      const pd = 0.11 * scale;

      // Titanium outer frame
      addTo(
        phone,
        createExtrudedSlab(pw, ph, pd, 0.18 * scale, 0.022 * scale),
        titaniumMat,
        0,
        0,
        0
      );
      // Front glossy glass bezel (front face at pd * 0.5 + 0.007 * scale)
      addTo(
        phone,
        createExtrudedSlab(
          pw * 0.94,
          ph * 0.96,
          0.014 * scale,
          0.15 * scale,
          0.004 * scale
        ),
        glassBezelMat,
        0,
        0,
        pd * 0.5
      );

      // Razor-sharp active phone screen (toneMapped: false & zero milky haze)
      const sMat = track(
        new THREE.MeshBasicMaterial({
          map: screenTex,
          toneMapped: false,
        })
      );
      addTo(
        phone,
        new THREE.PlaneGeometry(pw * 0.88, ph * 0.91),
        sMat,
        0,
        0,
        pd * 0.5 + 0.012 * scale,
        0,
        0,
        false
      );

      // Side metallic buttons
      addTo(
        phone,
        new THREE.BoxGeometry(0.02 * scale, 0.24 * scale, 0.03 * scale),
        aluminumDarkMat,
        pw * 0.505,
        ph * 0.12,
        0
      );
      addTo(
        phone,
        new THREE.BoxGeometry(0.02 * scale, 0.16 * scale, 0.03 * scale),
        aluminumDarkMat,
        -pw * 0.505,
        ph * 0.18,
        0
      );
      addTo(
        phone,
        new THREE.BoxGeometry(0.02 * scale, 0.16 * scale, 0.03 * scale),
        aluminumDarkMat,
        -pw * 0.505,
        ph * 0.05,
        0
      );

      // Rear camera plateau + triple lenses (visible if user drags to inspect 3D back)
      addTo(
        phone,
        createExtrudedSlab(
          pw * 0.42,
          pw * 0.44,
          0.04 * scale,
          0.08 * scale,
          0.01 * scale
        ),
        glassBezelMat,
        -pw * 0.22,
        ph * 0.28,
        -pd * 0.54
      );
      [
        [-pw * 0.3, ph * 0.35],
        [-pw * 0.3, ph * 0.21],
        [-pw * 0.15, ph * 0.28],
      ].forEach(([lx, ly]) => {
        addTo(
          phone,
          new THREE.CylinderGeometry(
            0.065 * scale,
            0.065 * scale,
            0.035 * scale,
            18
          ),
          aluminumDarkMat,
          lx,
          ly,
          -pd * 0.62,
          Math.PI / 2
        );
        addTo(
          phone,
          new THREE.CylinderGeometry(
            0.046 * scale,
            0.046 * scale,
            0.04 * scale,
            18
          ),
          lensMat,
          lx,
          ly,
          -pd * 0.63,
          Math.PI / 2
        );
      });

      return phone;
    };

    if (hasMonitor) {
      // === 3D STUDIO DISPLAY MONITOR ===
      const monitor = new THREE.Group();
      monitor.position.set(isDual ? -0.58 : 0, -0.05, 0);
      // Very slight 3D angle so aluminum edges & stand depth read clearly while screen stays razor-sharp
      monitor.rotation.set(-0.02, isDual ? 0.04 : 0.05, 0);

      const mw = isDual ? 3.82 : 4.02;
      const mh = isDual ? 2.22 : 2.34;
      const md = 0.12;

      // Brushed aluminum back enclosure with chamfered 3D sides
      addTo(
        monitor,
        createExtrudedSlab(mw, mh, md, 0.1, 0.024),
        aluminumMat,
        0,
        0.34,
        0
      );
      // Slim dark glass front bezel (front face at md * 0.5 + 0.008)
      addTo(
        monitor,
        createExtrudedSlab(mw - 0.06, mh - 0.06, 0.016, 0.075, 0.004),
        glassBezelMat,
        0,
        0.34,
        md * 0.5
      );

      // Razor-sharp 16:9 screen plane (starts with crisp fallback cover, swaps to video on first decoded frame)
      const screenMat = track(
        new THREE.MeshBasicMaterial({
          map: monitorTexture,
          toneMapped: false,
        })
      );
      if (videoEl && videoTexture) {
        const attachMonitorVideo = () => {
          if (screenMat.map !== videoTexture) {
            screenMat.map = videoTexture;
            screenMat.needsUpdate = true;
          }
        };
        if (videoEl.readyState >= 2) {
          attachMonitorVideo();
        } else {
          videoEl.addEventListener("loadeddata", attachMonitorVideo, { once: true });
          videoEl.addEventListener("canplay", attachMonitorVideo, { once: true });
          videoEl.addEventListener("playing", attachMonitorVideo, { once: true });
        }
      }
      addTo(
        monitor,
        new THREE.PlaneGeometry(mw - 0.22, mh - 0.2),
        screenMat,
        0,
        0.34,
        md * 0.5 + 0.013,
        0,
        0,
        false
      );
      // Tiny camera dot on top bezel
      addTo(
        monitor,
        new THREE.CircleGeometry(0.018, 14),
        aluminumDarkMat,
        0,
        0.34 + mh * 0.5 - 0.055,
        md * 0.5 + 0.014,
        0,
        0,
        false
      );

      // Rear cylindrical mount hinge
      addTo(
        monitor,
        new THREE.BoxGeometry(0.56, 0.24, 0.14),
        aluminumDarkMat,
        0,
        -0.12,
        -0.1
      );
      // Sculpted L-shaped aluminum neck stand
      addTo(
        monitor,
        createExtrudedSlab(0.52, 0.96, 0.065, 0.03, 0.012),
        aluminumMat,
        0,
        -0.88,
        -0.16,
        -0.18
      );
      // Solid chamfered aluminum base foot
      addTo(
        monitor,
        createExtrudedSlab(1.38, 0.055, 0.88, 0.06, 0.014),
        aluminumMat,
        0,
        -1.32,
        0.04
      );
      // Subtle front edge trim on base
      addTo(
        monitor,
        new THREE.BoxGeometry(1.26, 0.016, 0.04),
        aluminumDarkMat,
        0,
        -1.345,
        0.44
      );

      rig.add(monitor);
    }

    if (hasPhone) {
      const phone = buildPhone(phoneTexture, isDual ? 0.86 : 1.06);
      const activePhoneVideoEl =
        mobileVideoEl ?? (project.category === "android" ? videoEl : null);
      const activePhoneVideoTex =
        mobileVideoTexture ??
        (project.category === "android" ? videoTexture : null);
      if (activePhoneVideoEl && activePhoneVideoTex) {
        const screenMesh = phone.children.find(
          (child): child is THREE.Mesh =>
            child instanceof THREE.Mesh &&
            child.material instanceof THREE.MeshBasicMaterial &&
            child.material.map === phoneTexture
        );
        if (screenMesh) {
          const phoneMat = screenMesh.material as THREE.MeshBasicMaterial;
          const attachPhoneVideo = () => {
            if (phoneMat.map !== activePhoneVideoTex) {
              phoneMat.map = activePhoneVideoTex;
              phoneMat.needsUpdate = true;
            }
          };
          if (activePhoneVideoEl.readyState >= 2) {
            attachPhoneVideo();
          } else {
            activePhoneVideoEl.addEventListener("loadeddata", attachPhoneVideo, {
              once: true,
            });
            activePhoneVideoEl.addEventListener("canplay", attachPhoneVideo, {
              once: true,
            });
            activePhoneVideoEl.addEventListener("playing", attachPhoneVideo, {
              once: true,
            });
          }
        }
      }
      if (isDual) {
        // Responsive companion 3D Smartphone placed cleanly beside the 3D Studio Monitor
        phone.position.set(1.94, -0.34, 0.28);
        phone.rotation.set(-0.02, -0.06, 0);
      } else {
        phone.position.set(0, 0.02, 0);
        phone.rotation.set(-0.02, -0.06, 0);
      }
      rig.add(phone);
    }

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      camera.aspect = aspect;

      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      if (isDual) {
        // Fit both 3D Studio Monitor & companion 3D Smartphone cleanly with crisp readability
        const zForW = 2.68 / (tanHalfFov * Math.max(0.65, aspect));
        const zForH = 1.62 / tanHalfFov;
        camera.position.set(0, 0.16, Math.max(7.6, zForW, zForH));
        camera.lookAt(0, 0.04, 0);
      } else if (hasMonitor) {
        // Fit single 3D Studio Display Monitor snugly
        const zForW = 2.18 / (tanHalfFov * Math.max(0.65, aspect));
        const zForH = 1.62 / tanHalfFov;
        camera.position.set(0, 0.18, Math.max(6.8, zForW, zForH));
        camera.lookAt(0, 0.06, 0);
      } else {
        const zForW = 0.72 / (tanHalfFov * Math.max(0.55, aspect));
        const zForH = 1.24 / tanHalfFov;
        camera.position.set(0, 0.08, Math.max(5.5, zForW, zForH));
        camera.lookAt(0, 0.02, 0);
      }

      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Stay completely still by default (zero float, zero sway, zero hover tilt).
    // User can still optionally drag to inspect the 3D bevels/stand/back.
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const targetRot = { y: 0, x: 0 };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture?.(e.pointerId);
      dom.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRot.y += dx * 0.009;
      targetRot.x = Math.max(-0.28, Math.min(0.32, targetRot.x + dy * 0.006));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      dom.releasePointerCapture?.(e.pointerId);
      dom.style.cursor = "grab";
    };

    const onDoubleClick = () => {
      targetRot.y = 0;
      targetRot.x = 0;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);
    dom.addEventListener("dblclick", onDoubleClick);

    let raf = 0;
    let alive = true;
    let inView = false;
    let readySent = false;

    const cur = { y: 0, x: 0 };

    const syncVideos = () => {
      const shouldPlay = inView && !document.hidden && playingRef.current;
      if (videoEl) {
        if (shouldPlay && videoEl.paused) videoEl.play().catch(() => {});
        else if (!shouldPlay && !videoEl.paused) videoEl.pause();
      }
      if (mobileVideoEl) {
        if (shouldPlay && mobileVideoEl.paused)
          mobileVideoEl.play().catch(() => {});
        else if (!shouldPlay && !mobileVideoEl.paused) mobileVideoEl.pause();
      }
    };

    const renderFrame = () => {
      cur.y += (targetRot.y - cur.y) * 0.12;
      cur.x += (targetRot.x - cur.x) * 0.12;

      rig.rotation.y = cur.y;
      rig.rotation.x = cur.x;
      rig.position.y = 0;

      renderer.render(scene, camera);
      if (!readySent) {
        readySent = true;
        dom.dataset.ready = "true";
        setReady(true);
      }
    };

    const animate = () => {
      raf = 0;
      if (!alive || !inView || document.hidden) return;
      renderFrame();
      raf = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!alive || raf !== 0) return;
      raf = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const updateActiveState = () => {
      syncVideos();
      if (inView && !document.hidden) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    syncPlaybackRef.current = syncVideos;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updateActiveState();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      updateActiveState();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Render one initial frame so the device is visible immediately on mount
    renderFrame();

    return () => {
      alive = false;
      syncPlaybackRef.current = null;
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      dom.removeEventListener("dblclick", onDoubleClick);
      videoRefs.current = [];
      if (videoEl) {
        videoEl.pause();
        videoEl.src = "";
      }
      if (mobileVideoEl) {
        mobileVideoEl.pause();
        mobileVideoEl.src = "";
      }
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [project, lang]);

  return (
    <div
      ref={containerRef}
      aria-label={
        lang === "en"
          ? `3D device demo for ${project.title}`
          : `Demo perangkat 3D untuk ${project.title}`
      }
      className={`relative mx-auto w-full ${
        expanded ? "h-[380px] sm:h-[460px]" : "h-[300px] sm:h-[370px]"
      }`}
    >
      {!ready ? (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-xs font-semibold text-[#4E586B]">
            {lang === "en" ? "Loading 3D demo..." : "Memuat demo 3D..."}
          </span>
        </div>
      ) : null}
    </div>
  );
}
