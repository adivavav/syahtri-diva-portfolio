"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface MobileStage3DProps {
  deviceType: "monitor" | "phone";
  title: string;
  posterSrc?: string;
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
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x73819c);
  const planeGeo = new THREE.PlaneGeometry(1, 1);
  const mats: THREE.Material[] = [];

  const addPanel = (
    color: number,
    pos: [number, number, number],
    scale: [number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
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

export default function MobileStage3D({
  deviceType,
  title,
  posterSrc,
}: MobileStage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  // Persistent refs so chapter switches update in <1ms with ZERO WebGL teardown!
  const sceneControllerRef = useRef<{
    setDevice: (kind: "monitor" | "phone") => void;
    setImage: (src: string | undefined, fallbackTitle: string) => void;
  } | null>(null);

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
    renderer.toneMappingExposure = 1.08;

    const dom = renderer.domElement;
    dom.className = "block h-full w-full";
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const envTarget = buildStudioEnvironment(renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x566480, 0.92);
    const keyLight = new THREE.DirectionalLight(0xfff8f0, 2.25);
    keyLight.position.set(4.5, 6.2, 5.5);
    const rimLight = new THREE.DirectionalLight(0x7c9bff, 1.55);
    rimLight.position.set(-4.8, 3.2, -4.5);
    const fillLight = new THREE.DirectionalLight(0xdbe7ff, 0.75);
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
    const configureTex = <T extends THREE.Texture>(tex: T): T => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAnisotropy;
      return tex;
    };

    const aluminumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd5dde9,
        metalness: 0.78,
        roughness: 0.22,
        clearcoat: 0.35,
      })
    );
    const aluminumDarkMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x9aa6bc,
        metalness: 0.82,
        roughness: 0.26,
      })
    );
    const titaniumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x262d3b,
        metalness: 0.86,
        roughness: 0.2,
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
        metalness: 0.45,
        roughness: 0.08,
        clearcoat: 1,
      })
    );

    const monCanvas = document.createElement("canvas");
    monCanvas.width = 1280;
    monCanvas.height = 720;
    const monTex = configureTex(track(new THREE.CanvasTexture(monCanvas)));
    const monScreenMat = track(
      new THREE.MeshBasicMaterial({ map: monTex, toneMapped: false })
    );

    const phCanvas = document.createElement("canvas");
    phCanvas.width = 540;
    phCanvas.height = 1080;
    const phTex = configureTex(track(new THREE.CanvasTexture(phCanvas)));
    const phScreenMat = track(
      new THREE.MeshBasicMaterial({ map: phTex, toneMapped: false })
    );

    const addTo = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      rx = 0,
      ry = 0
    ) => {
      const mesh = new THREE.Mesh(track(geo), mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, 0);
      parent.add(mesh);
      return mesh;
    };

    // Build BOTH 3D Monitor and 3D Smartphone once (zero teardown on scroll!)
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, -0.06, 0);
    const mw = 3.6;
    const mh = 2.1;
    const md = 0.12;
    addTo(monitorGroup, createExtrudedSlab(mw, mh, md, 0.1, 0.024), aluminumMat, 0, 0.32, 0);
    addTo(monitorGroup, createExtrudedSlab(mw - 0.06, mh - 0.06, 0.016, 0.075, 0.004), glassBezelMat, 0, 0.32, md * 0.5);
    addTo(monitorGroup, new THREE.PlaneGeometry(mw - 0.2, mh - 0.18), monScreenMat, 0, 0.32, md * 0.5 + 0.013);
    addTo(monitorGroup, new THREE.BoxGeometry(0.52, 0.22, 0.14), aluminumDarkMat, 0, -0.1, -0.1);
    addTo(monitorGroup, createExtrudedSlab(0.48, 0.88, 0.065, 0.03, 0.012), aluminumMat, 0, -0.82, -0.15, -0.18);
    addTo(monitorGroup, createExtrudedSlab(1.3, 0.055, 0.84, 0.06, 0.014), aluminumMat, 0, -1.24, 0.04);
    rig.add(monitorGroup);

    const phoneGroup = new THREE.Group();
    const scale = 1.08;
    const pw = 1.08 * scale;
    const ph = 2.18 * scale;
    const pd = 0.11 * scale;
    addTo(phoneGroup, createExtrudedSlab(pw, ph, pd, 0.18 * scale, 0.022 * scale), titaniumMat, 0, 0, 0);
    addTo(phoneGroup, createExtrudedSlab(pw * 0.94, ph * 0.96, 0.014 * scale, 0.15 * scale, 0.004 * scale), glassBezelMat, 0, 0, pd * 0.5);
    addTo(phoneGroup, new THREE.PlaneGeometry(pw * 0.88, ph * 0.91), phScreenMat, 0, 0, pd * 0.5 + 0.012 * scale);
    addTo(phoneGroup, new THREE.BoxGeometry(0.02 * scale, 0.24 * scale, 0.03 * scale), aluminumDarkMat, pw * 0.505, ph * 0.12, 0);
    addTo(phoneGroup, new THREE.BoxGeometry(0.02 * scale, 0.16 * scale, 0.03 * scale), aluminumDarkMat, -pw * 0.505, ph * 0.18, 0);
    addTo(phoneGroup, new THREE.BoxGeometry(0.02 * scale, 0.16 * scale, 0.03 * scale), aluminumDarkMat, -pw * 0.505, ph * 0.05, 0);
    addTo(phoneGroup, createExtrudedSlab(pw * 0.42, pw * 0.44, 0.04 * scale, 0.08 * scale, 0.01 * scale), glassBezelMat, -pw * 0.22, ph * 0.28, -pd * 0.54);
    [
      [-pw * 0.3, ph * 0.35],
      [-pw * 0.3, ph * 0.21],
      [-pw * 0.15, ph * 0.28],
    ].forEach(([lx, ly]) => {
      addTo(phoneGroup, new THREE.CylinderGeometry(0.065 * scale, 0.065 * scale, 0.035 * scale, 16), aluminumDarkMat, lx, ly, -pd * 0.62, Math.PI / 2);
      addTo(phoneGroup, new THREE.CylinderGeometry(0.046 * scale, 0.046 * scale, 0.04 * scale, 16), lensMat, lx, ly, -pd * 0.63, Math.PI / 2);
    });
    rig.add(phoneGroup);

    let activeKind: "monitor" | "phone" = deviceType;
    const imgCache = new Map<string, HTMLImageElement>();

    const updateCamera = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      if (activeKind === "monitor") {
        const zForW = 2.08 / (tanHalfFov * Math.max(0.6, aspect));
        const zForH = 1.54 / tanHalfFov;
        camera.position.set(0, 0.2, Math.max(6.2, zForW, zForH));
        camera.lookAt(0, 0.04, 0);
      } else {
        const zForW = 0.85 / (tanHalfFov * Math.max(0.55, aspect));
        const zForH = 1.32 / tanHalfFov;
        camera.position.set(0, 0.1, Math.max(5.2, zForW, zForH));
        camera.lookAt(0, 0, 0);
      }
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    const drawToCanvas = (
      canvas: HTMLCanvasElement,
      tex: THREE.CanvasTexture,
      img: HTMLImageElement | null,
      fallbackTitle: string
    ) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#181B20";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (img && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = "#E6EBF8";
        ctx.font = "700 34px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(fallbackTitle, canvas.width / 2, canvas.height / 2);
      }
      tex.needsUpdate = true;
    };

    const applyDevice = (kind: "monitor" | "phone") => {
      activeKind = kind;
      monitorGroup.visible = kind === "monitor";
      phoneGroup.visible = kind === "phone";
      updateCamera();
    };

    const applyImage = (src: string | undefined, fallbackTitle: string) => {
      const canvas = activeKind === "monitor" ? monCanvas : phCanvas;
      const tex = activeKind === "monitor" ? monTex : phTex;
      if (!src) {
        drawToCanvas(canvas, tex, null, fallbackTitle);
        return;
      }
      const cached = imgCache.get(src);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        drawToCanvas(canvas, tex, cached, fallbackTitle);
        return;
      }
      drawToCanvas(canvas, tex, null, fallbackTitle);
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        imgCache.set(src, img);
        drawToCanvas(canvas, tex, img, fallbackTitle);
      };
      img.src = src;
    };

    sceneControllerRef.current = {
      setDevice: applyDevice,
      setImage: applyImage,
    };

    applyDevice(deviceType);
    applyImage(posterSrc, title);

    const ro = new ResizeObserver(updateCamera);
    ro.observe(container);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dragging = false;
    let lastX = 0;
    let dragYaw = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      dom.setPointerCapture?.(e.pointerId);
      dom.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragYaw += dx * 0.012;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      dom.releasePointerCapture?.(e.pointerId);
      dom.style.cursor = "grab";
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);

    let raf = 0;
    let alive = true;
    let inView = true;
    let readySent = false;
    let curY = 0;

    const animate = (now: number) => {
      if (!alive || !inView || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(animate);

      const autoYaw = reducedMotion
        ? 0.14
        : activeKind === "monitor"
          ? Math.sin(now * 0.00075) * 0.42
          : Math.sin(now * 0.00085) * 0.58;
      const floatY = reducedMotion ? 0 : Math.sin(now * 0.0018) * 0.04;

      curY += (autoYaw + dragYaw - curY) * 0.08;
      rig.rotation.y = curY;
      rig.position.y = floatY;

      renderer.render(scene, camera);
      if (!readySent) {
        readySent = true;
        dom.dataset.ready = "true";
        setReady(true);
      }
    };

    const startLoop = () => {
      if (alive && inView && !document.hidden && raf === 0) {
        raf = requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        startLoop();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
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
      sceneControllerRef.current = null;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
    // Mount once for silky 60fps chapter transitions without WebGL teardown
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const ctrl = sceneControllerRef.current;
    if (!ctrl) return;
    ctrl.setDevice(deviceType);
    ctrl.setImage(posterSrc, title);
  }, [deviceType, posterSrc, title]);

  return (
    <div
      ref={containerRef}
      aria-label={`3D rotating ${deviceType} preview for ${title}`}
      className="relative mx-auto h-[250px] w-full max-w-[330px]"
    >
      {!ready ? (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-xs font-semibold text-[#4E586B]">
            Memuat 3D...
          </span>
        </div>
      ) : null}
    </div>
  );
}
