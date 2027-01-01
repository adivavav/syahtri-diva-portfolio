"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface RetroComputer3DProps {
  activeLabel: string;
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

function createBeveledBox(
  w: number,
  h: number,
  d: number,
  radius: number,
  bevel = 0.05
) {
  const shape = createRoundedRectShape(
    Math.max(0.05, w - bevel * 2),
    Math.max(0.05, h - bevel * 2),
    Math.max(0.01, radius - bevel)
  );
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

// High-contrast studio HDR-like environment for rich specular highlights & dark/light gradients
function buildStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x5d6982);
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

  addPanel(0xfff9f0, [5, 7, 6], [10, 6]);
  addPanel(0x9ec0ff, [-7, 3, 4], [5, 11]);
  addPanel(0xdbe7ff, [7, 0.5, 4], [4, 9]);
  addPanel(0x5c7ce6, [-3, 5, -7], [11, 5]);
  addPanel(0x2d3648, [0, -7, 1], [16, 10]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(envScene, 0.045);
  pmrem.dispose();
  planeGeo.dispose();
  mats.forEach((m) => m.dispose());
  return target;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Expressive LED robot eyes (tall rounded-rectangle pill eyes inspired by Sphere/EMO)
function drawRobotScreen(
  canvas: HTMLCanvasElement,
  label: string,
  timeSec: number,
  reducedMotion: boolean
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#060911";
  ctx.fillRect(0, 0, w, h);

  const bgGlow = ctx.createRadialGradient(
    w / 2,
    h * 0.45,
    20,
    w / 2,
    h * 0.45,
    w * 0.58
  );
  bgGlow.addColorStop(0, "rgba(72, 198, 255, 0.2)");
  bgGlow.addColorStop(0.6, "rgba(44, 64, 168, 0.09)");
  bgGlow.addColorStop(1, "rgba(6, 9, 17, 0)");
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, w, h);

  const t = reducedMotion ? 0 : timeSec % 8;

  let lookX = 0;
  let lookY = 0;
  let leftScaleY = 1;
  let rightScaleY = 1;
  let rightWink = false;
  let happyBoth = false;
  let blushAlpha = 0;

  if (!reducedMotion) {
    if (t >= 0.8 && t < 2.2) {
      const p = Math.sin(((t - 0.8) / 1.4) * Math.PI);
      lookX = -24 * p;
      lookY = -6 * p;
    } else if (t >= 4.4 && t < 5.8) {
      const p = Math.sin(((t - 4.4) / 1.4) * Math.PI);
      lookX = 24 * p;
      lookY = -8 * p;
    }

    if (t >= 2.4 && t < 2.66) {
      const p = Math.sin(((t - 2.4) / 0.26) * Math.PI);
      leftScaleY = Math.max(0.08, 1 - p * 0.92);
      rightScaleY = leftScaleY;
    }

    if (t >= 3.0 && t < 4.1) {
      rightWink = true;
      lookY = -4;
      const p = Math.sin(((t - 3.0) / 1.1) * Math.PI);
      blushAlpha = 0.58 * p;
    }

    if (t >= 6.3 && t < 7.3) {
      happyBoth = true;
      const p = Math.sin(((t - 6.3) / 1.0) * Math.PI);
      blushAlpha = 0.48 * p;
    }
  }

  const eyeW = 92;
  const eyeH = 138;
  const centerY = 172 + lookY;
  const leftX = w / 2 - 76 + lookX;
  const rightX = w / 2 + 76 + lookX;

  const drawPillEye = (cx: number, cy: number, scaleY: number) => {
    const hCur = Math.max(12, eyeH * scaleY);
    const wCur = eyeW + (1 - scaleY) * 14;
    const x = cx - wCur / 2;
    const y = cy - hCur / 2;

    ctx.save();
    ctx.shadowColor = "#38BDF8";
    ctx.shadowBlur = 30;
    const eyeGrad = ctx.createLinearGradient(x, y, x, y + hCur);
    eyeGrad.addColorStop(0, "#EBFAFF");
    eyeGrad.addColorStop(0.35, "#7DD3FC");
    eyeGrad.addColorStop(1, "#2563EB");
    ctx.fillStyle = eyeGrad;
    drawRoundedRect(ctx, x, y, wCur, hCur, 36);
    ctx.fill();

    if (scaleY > 0.45) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      drawRoundedRect(ctx, x + 16, y + 16, 18, 32, 9);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawHappyArcEye = (cx: number, cy: number) => {
    ctx.save();
    ctx.shadowColor = "#38BDF8";
    ctx.shadowBlur = 24;
    ctx.strokeStyle = "#93E5FF";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy + 16, 40, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();
  };

  if (happyBoth) {
    drawHappyArcEye(leftX, centerY);
    drawHappyArcEye(rightX, centerY);
  } else {
    drawPillEye(leftX, centerY, leftScaleY);
    if (rightWink) {
      drawHappyArcEye(rightX, centerY);
    } else {
      drawPillEye(rightX, centerY, rightScaleY);
    }
  }

  if (blushAlpha > 0.02) {
    ctx.save();
    ctx.fillStyle = `rgba(125, 162, 255, ${blushAlpha.toFixed(2)})`;
    ctx.shadowColor = "#7DA2FF";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.ellipse(leftX - 38, centerY + 66, 22, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(rightX + 38, centerY + 66, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = "rgba(6, 9, 17, 0.24)";
  for (let y = 0; y < h; y += 7) {
    ctx.fillRect(0, y, w, 1.5);
  }
  for (let x = 0; x < w; x += 7) {
    ctx.fillRect(x, 0, 1.2, h);
  }

  const safeLabel = label.toUpperCase().slice(0, 18);
  ctx.fillStyle = "rgba(147, 197, 253, 0.78)";
  ctx.font = "700 18px Consolas, monospace";
  ctx.textAlign = "center";
  ctx.fillText(`SD · ${safeLabel}`, w / 2, h - 24);
}

export default function RetroComputer3D({ activeLabel }: RetroComputer3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef(activeLabel);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    labelRef.current = activeLabel;
  }, [activeLabel]);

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
    // Real self-shadowing across monitor, base unit, and keyboard (no boxy floor plane)
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const dom = renderer.domElement;
    dom.className = "pointer-events-none block h-full w-full";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const envTarget = buildStudioEnvironment(renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 100);
    camera.position.set(0, 1.48, 7.1);
    camera.lookAt(0, 0.14, 0.08);

    // Sculpted 3-point + hemisphere + CRT bounce lighting for rich 3D tonal depth
    const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x5c6b86, 0.9);
    const ambient = new THREE.AmbientLight(0xdce4f4, 0.22);

    const isMobileInit = window.innerWidth < 768;
    const shadowSize = isMobileInit ? 512 : 1024;
    const keyLight = new THREE.DirectionalLight(0xfff6eb, 2.35);
    keyLight.position.set(4.5, 6.2, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0006;
    keyLight.shadow.radius = 4;

    const rimLight = new THREE.DirectionalLight(0x6d8ef7, 1.75);
    rimLight.position.set(-4.8, 3.4, -4.2);

    const fillLight = new THREE.DirectionalLight(0xc2d5fa, 0.65);
    fillLight.position.set(-4.2, 1.0, 4.2);

    scene.add(hemiLight, ambient, keyLight, rimLight, fillLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Soft cyan-blue bounce light emitted from the animated robot-eyes screen
    const screenGlowLight = new THREE.PointLight(0x38bdf8, 1.35, 3.4, 1.6);
    screenGlowLight.position.set(0, 0.78, 1.1);
    rig.add(screenGlowLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Richer sculpted titanium-pearl, brushed slate-steel, anodized graphite & jewel accents
    const shellMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4dce9,
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22,
      })
    );
    const shellMidMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x9aa7bf,
        roughness: 0.4,
        metalness: 0.18,
        clearcoat: 0.28,
        clearcoatRoughness: 0.28,
      })
    );
    const keycapLightMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc2cde0,
        roughness: 0.38,
        metalness: 0.08,
        clearcoat: 0.25,
      })
    );
    const bezelMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x161b26,
        roughness: 0.26,
        metalness: 0.22,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18,
      })
    );
    const ventMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x202736,
        roughness: 0.7,
      })
    );
    const metalMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xaebad0,
        roughness: 0.2,
        metalness: 0.9,
      })
    );
    const terracottaMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd64526,
        roughness: 0.26,
        clearcoat: 0.55,
      })
    );
    const cobaltMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x2c40a8,
        roughness: 0.24,
        clearcoat: 0.6,
      })
    );
    const ledMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.8,
      })
    );

    const addPart = (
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
      rig.add(mesh);
      return mesh;
    };

    // Beveled desktop base unit + brushed slate lower chassis + cobalt accent trim + rubber feet
    addPart(createBeveledBox(2.5, 0.48, 1.98, 0.15, 0.05), shellMat, 0, -0.42, -0.08);
    addPart(createBeveledBox(2.4, 0.11, 1.88, 0.1, 0.02), shellMidMat, 0, -0.66, -0.08);
    addPart(new THREE.BoxGeometry(2.44, 0.028, 0.02), cobaltMat, 0, -0.2, 0.915, 0, 0, false);
    for (const fx of [-0.95, 0.95]) {
      for (const fz of [-0.75, 0.62]) {
        addPart(new THREE.CylinderGeometry(0.11, 0.12, 0.07, 16), bezelMat, fx, -0.73, fz);
      }
    }

    // Front recessed floppy bay, eject button, glowing LED & power switch
    addPart(createBeveledBox(0.92, 0.22, 0.06, 0.04, 0.012), shellMidMat, 0.6, -0.42, 0.91);
    addPart(new THREE.BoxGeometry(0.76, 0.055, 0.05), ventMat, 0.6, -0.41, 0.935);
    addPart(new THREE.BoxGeometry(0.13, 0.04, 0.05), metalMat, 0.88, -0.48, 0.935);
    addPart(new THREE.BoxGeometry(0.1, 0.032, 0.04), ledMat, 0.24, -0.35, 0.935, 0, 0, false);

    for (let i = 0; i < 6; i++) {
      addPart(new THREE.BoxGeometry(0.035, 0.24, 0.03), ventMat, -0.58 + i * 0.085, -0.42, 0.915);
    }

    addPart(createBeveledBox(0.24, 0.24, 0.06, 0.04, 0.01), bezelMat, -0.94, -0.42, 0.9);
    addPart(createBeveledBox(0.17, 0.17, 0.08, 0.03, 0.012), terracottaMat, -0.94, -0.42, 0.935);

    // Rear I/O ports
    addPart(new THREE.BoxGeometry(1.5, 0.24, 0.05), bezelMat, 0, -0.42, -1.07);
    for (let p = 0; p < 4; p++) {
      addPart(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 12), metalMat, -0.45 + p * 0.3, -0.42, -1.09, Math.PI / 2);
    }

    // Swivel pedestal
    addPart(new THREE.CylinderGeometry(0.56, 0.68, 0.19, 28), shellMidMat, 0, -0.11, -0.12);
    addPart(new THREE.CylinderGeometry(0.42, 0.48, 0.09, 24), bezelMat, 0, -0.02, -0.12);

    // Sculpted beveled CRT monitor front & tapered slate rear housing
    addPart(createBeveledBox(2.2, 1.62, 1.12, 0.24, 0.07), shellMat, 0, 0.78, 0.02);
    addPart(createBeveledBox(1.7, 1.24, 0.68, 0.18, 0.055), shellMidMat, 0, 0.78, -0.74);
    addPart(createBeveledBox(1.16, 0.86, 0.34, 0.14, 0.04), shellMidMat, 0, 0.76, -1.14);
    addPart(createBeveledBox(1.88, 1.32, 0.12, 0.14, 0.025), bezelMat, 0, 0.8, 0.56);

    // Dynamic animated robot-eyes LED screen
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512;
    screenCanvas.height = 384;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    drawRobotScreen(screenCanvas, labelRef.current, 0, reducedMotion);

    const screenTexture = track(new THREE.CanvasTexture(screenCanvas));
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    const screenMat = track(
      new THREE.MeshBasicMaterial({ map: screenTexture })
    );
    addPart(new THREE.PlaneGeometry(1.66, 1.12), screenMat, 0, 0.8, 0.628, 0, 0, false);

    // Glossy glass reflection overlay over screen
    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.12,
        roughness: 0.05,
        metalness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
      })
    );
    addPart(new THREE.PlaneGeometry(1.68, 1.14), glassMat, 0, 0.8, 0.635, 0, 0, false);

    // Side, top & rear ventilation louvers
    for (let i = 0; i < 7; i++) {
      const zPos = -0.36 + i * 0.115;
      addPart(new THREE.BoxGeometry(0.03, 0.7, 0.045), ventMat, 1.09, 0.82, zPos);
      addPart(new THREE.BoxGeometry(0.03, 0.7, 0.045), ventMat, -1.09, 0.82, zPos);
      addPart(new THREE.BoxGeometry(1.2, 0.03, 0.045), ventMat, 0, 1.59, zPos);
    }
    for (let i = 0; i < 5; i++) {
      addPart(new THREE.BoxGeometry(0.7, 0.04, 0.03), ventMat, 0, 0.56 + i * 0.1, -1.31);
    }

    // Beveled mechanical keyboard + contrasting sculpted keycaps + spacebar + cable
    addPart(createBeveledBox(2.1, 0.14, 0.8, 0.08, 0.025), shellMat, -0.18, -0.62, 1.36, 0.14);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 10; col++) {
        if (row === 3 && col >= 3 && col <= 6) {
          if (col === 3) {
            addPart(
              createBeveledBox(0.68, 0.075, 0.125, 0.02, 0.01),
              shellMidMat,
              -0.18,
              -0.575,
              1.58,
              0.14
            );
          }
          continue;
        }
        const isEsc = row === 0 && col === 0;
        const isEnter = row === 2 && col === 9;
        const isDark = col === 0 || col === 9;
        const mat = isEsc
          ? terracottaMat
          : isEnter
            ? cobaltMat
            : isDark
              ? bezelMat
              : keycapLightMat;
        addPart(
          createBeveledBox(0.145, 0.075, 0.125, 0.02, 0.01),
          mat,
          -0.98 + col * 0.178,
          -0.515 - row * 0.02,
          1.11 + row * 0.155,
          0.14
        );
      }
    }

    const kbCable = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, -0.6, 0.96),
      new THREE.Vector3(-0.22, -0.66, 0.72),
      new THREE.Vector3(-0.15, -0.58, 0.45),
    ]);
    addPart(new THREE.TubeGeometry(kbCable, 18, 0.02, 8, false), ventMat, 0, 0, 0);

    // Sculpted mouse + split buttons + cobalt scroll wheel + curved cable
    addPart(createBeveledBox(0.4, 0.15, 0.58, 0.16, 0.045), shellMat, 1.24, -0.63, 1.38);
    addPart(createBeveledBox(0.15, 0.05, 0.2, 0.04, 0.01), shellMidMat, 1.15, -0.55, 1.21);
    addPart(createBeveledBox(0.15, 0.05, 0.2, 0.04, 0.01), shellMidMat, 1.33, -0.55, 1.21);
    addPart(new THREE.CylinderGeometry(0.022, 0.022, 0.08, 12), cobaltMat, 1.24, -0.54, 1.21);

    const mouseCable = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.24, -0.62, 1.09),
      new THREE.Vector3(1.36, -0.66, 0.74),
      new THREE.Vector3(1.18, -0.6, 0.35),
      new THREE.Vector3(1.06, -0.5, 0.05),
    ]);
    addPart(new THREE.TubeGeometry(mouseCable, 24, 0.018, 8, false), ventMat, 0, 0, 0);

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Calibrated scroll-driven spin: lands dead-front (rotY = 0) at #proyek
    const target = { y: 0, x: 0.08, lift: 0 };
    const updateFromScroll = () => {
      if (reducedMotion) {
        target.y = 0;
        target.x = 0.08;
        target.lift = 0;
        return;
      }
      const rect = container.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      const sweetSpot = window.innerHeight * 0.36;
      const rawOffset = (center - sweetSpot) / (window.innerHeight * 0.72);
      const clamped = Math.max(-1, Math.min(1, rawOffset));
      const eased = Math.sign(clamped) * Math.pow(Math.abs(clamped), 1.45);

      target.y = eased >= 0 ? eased * 2.65 : eased * 1.9;
      target.x = 0.08 + Math.abs(eased) * 0.1;
      target.lift = (1 - Math.abs(clamped)) * 0.06;
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    updateFromScroll();

    let raf = 0;
    let alive = true;
    let inView = false;
    let lastDraw = 0;

    const cur = { y: target.y, x: target.x, lift: target.lift };
    let readySent = false;

    const animate = (now: number) => {
      if (!alive || !inView || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(animate);

      if (!reducedMotion && now - lastDraw > 33) {
        lastDraw = now;
        drawRobotScreen(screenCanvas, labelRef.current, now / 1000, false);
        screenTexture.needsUpdate = true;
      }

      const breatheY = !reducedMotion ? Math.sin(now * 0.0016) * 0.025 : 0;
      cur.y += (target.y - cur.y) * 0.1;
      cur.x += (target.x - cur.x) * 0.1;
      cur.lift += (target.lift - cur.lift) * 0.1;

      rig.rotation.y = cur.y;
      rig.rotation.x = cur.x;
      rig.position.y = cur.lift + breatheY;
      dom.dataset.rotY = cur.y.toFixed(3);

      renderer.render(scene, camera);
      if (!readySent) {
        readySent = true;
        dom.dataset.ready = "true";
        setWebglReady(true);
      }
    };

    const startLoop = () => {
      if (alive && inView && !document.hidden && raf === 0) {
        raf = requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          startLoop();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative mx-auto h-[240px] w-full max-w-[300px] sm:h-[310px] sm:max-w-[360px] md:h-[330px] md:max-w-[380px]"
    >
      {!webglReady ? (
        <div className="flex h-full w-full items-center justify-center">
          <div className="glass-card flex h-44 w-56 flex-col items-center justify-center rounded-2xl p-4 text-center">
            <span className="font-heading text-sm font-extrabold tracking-tight text-[#364C84]">
              SD
            </span>
            <span className="mt-1 text-xs font-semibold text-[#333333]">
              {activeLabel}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
