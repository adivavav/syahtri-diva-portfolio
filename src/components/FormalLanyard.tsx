"use client";

import { useEffect, useRef, useState } from "react";
import Lanyard from "./react-bits/Lanyard";

const frontImage = "/images/lanyard-front.webp";
const backImage = "/images/lanyard-back.webp";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

function swingPosition(
  offset: number,
  velocity: number,
  elapsed: number,
  frequency: number,
  friction: number
) {
  return (
    Math.exp(-friction * elapsed) *
    (offset * Math.cos(frequency * elapsed) +
      ((velocity + friction * offset) / frequency) *
        Math.sin(frequency * elapsed))
  );
}

interface DragGesture {
  id: number;
  x: number;
  y: number;
  fromX: number;
  fromY: number;
  velocityX: number;
  velocityY: number;
  time: number;
  length: number;
  center: number;
  reach: number;
  paths: NodeListOf<SVGPathElement>;
}

function moveLanyard(
  stage: HTMLDivElement,
  paths: NodeListOf<SVGPathElement>,
  x: number,
  y: number,
  grip: Pick<DragGesture, "center" | "length">,
  bend: number
) {
  const { center, length } = grip;
  const end = length + y + 4;
  const curve = `M ${center} 0 C ${(center + bend).toFixed(2)} ${(end * 0.35).toFixed(2)} ${(center + x - bend * 0.28).toFixed(2)} ${(end * 0.72).toFixed(2)} ${(center + x).toFixed(2)} ${end}`;
  for (const path of paths) path.setAttribute("d", curve);
  stage.dataset.swinging = "";
  stage.style.setProperty("--lanyard-x", `${x}px`);
  stage.style.setProperty("--lanyard-y", `${y}px`);
  stage.style.setProperty("--lanyard-tilt", `${clamp(-x * 0.32, -28, 28)}deg`);
  stage.style.setProperty("--lanyard-twist", `${clamp(x * 0.18, -18, 18)}deg`);
}

interface FormalLanyardProps {
  en?: boolean;
}

export default function FormalLanyard({ en = false }: FormalLanyardProps) {
  const stage = useRef<HTMLDivElement | null>(null);
  const strap = useRef<SVGSVGElement | null>(null);
  const gesture = useRef<DragGesture | null>(null);
  const dragged = useRef(false);
  const recoil = useRef(0);
  const pose = useRef({ x: 0, y: 0, bend: 0 });
  const [motion, setMotion] = useState(false);
  const [flipped, setFlipped] = useState(false);

  // Mount 3D lanyard immediately on desktop hydration with zero artificial delay
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let width = element.clientWidth;
    const resize =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            const nextWidth = element.clientWidth;
            if (nextWidth === width) return;
            width = nextWidth;
            gesture.current = null;
            cancelAnimationFrame(recoil.current);
            pose.current = { x: 0, y: 0, bend: 0 };
            delete element.dataset.swinging;
            delete element.dataset.dragging;
            element.removeAttribute("style");
          });
    resize?.observe(element);
    return () => {
      resize?.disconnect();
      cancelAnimationFrame(recoil.current);
    };
  }, []);

  function startDrag(event: React.PointerEvent<HTMLButtonElement>) {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !stage.current ||
      !strap.current
    ) {
      return;
    }
    cancelAnimationFrame(recoil.current);
    dragged.current = false;
    const { x, y } = pose.current;
    const card = event.currentTarget;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      fromX: x,
      fromY: y,
      velocityX: 0,
      velocityY: 0,
      time: event.timeStamp,
      length: Math.max(1, card.offsetTop),
      center: card.offsetLeft,
      reach: Math.max(
        0,
        Math.min(120, (stage.current.clientWidth - card.offsetWidth) / 2 - 8)
      ),
      paths: strap.current.querySelectorAll("path"),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveCard(event: React.PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId || !stage.current) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!dragged.current && Math.hypot(dx, dy) < 7) return;
    dragged.current = true;

    const x = clamp(start.fromX + dx * 0.92, -start.reach, start.reach);
    const y = clamp(start.fromY + dy * 0.84, -36, 76);
    const elapsed = Math.max(8, event.timeStamp - start.time) / 1000;
    const velocityX = clamp((x - pose.current.x) / elapsed, -560, 560);
    const velocityY = clamp((y - pose.current.y) / elapsed, -420, 420);
    start.velocityX = start.velocityX * 0.36 + velocityX * 0.64;
    start.velocityY = start.velocityY * 0.36 + velocityY * 0.64;
    start.time = event.timeStamp;
    const bend = clamp(x * 0.22 - start.velocityX * 0.046, -42, 42);
    pose.current = { x, y, bend };
    stage.current.dataset.dragging = "";
    moveLanyard(stage.current, start.paths, x, y, start, bend);
  }

  function finishDrag(event: React.PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId || !stage.current) return;
    gesture.current = null;
    const lanyard = stage.current;
    delete lanyard.dataset.dragging;
    const { x, y, bend } = pose.current;
    if (!x && !y && !bend) return;
    const momentum =
      event.type === "pointerup"
        ? Math.exp(-(event.timeStamp - start.time) / 45)
        : 0;
    const grip = start;
    const releasedAt = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function settle(now: number) {
      const elapsed = Math.max(0, now - releasedAt) / 1000;
      const finished = elapsed >= 1.35 || reducedMotion.matches;
      const nextX = finished
        ? 0
        : clamp(
            swingPosition(x, grip.velocityX * momentum, elapsed, 9.5, 3.6),
            -grip.reach,
            grip.reach
          );
      const nextY = finished
        ? 0
        : clamp(
            swingPosition(y, grip.velocityY * momentum, elapsed, 14, 5.2),
            -44,
            84
          );
      const nextBend = finished
        ? 0
        : nextX * 0.22 +
          swingPosition(bend - x * 0.22, -x * 3, elapsed, 12, 4.5);
      pose.current = { x: nextX, y: nextY, bend: nextBend };
      if (finished) {
        delete lanyard.dataset.swinging;
        lanyard.removeAttribute("style");
      } else {
        moveLanyard(lanyard, grip.paths, nextX, nextY, grip, nextBend);
      }
      if (!finished) recoil.current = requestAnimationFrame(settle);
    }
    recoil.current = requestAnimationFrame(settle);
  }

  function flipCard(event: React.MouseEvent<HTMLButtonElement>) {
    if (event.detail > 0 && dragged.current) {
      dragged.current = false;
      return;
    }
    setFlipped((value) => !value);
  }

  return (
    <div className="formal-lanyard" ref={stage}>
      <svg className="formal-lanyard-curve" ref={strap} aria-hidden="true">
        <path className="formal-lanyard-edge" />
        <path className="formal-lanyard-band" />
        <path className="formal-lanyard-stitch" transform="translate(-4.2)" />
        <path className="formal-lanyard-stitch" transform="translate(4.2)" />
      </svg>

      <button
        type="button"
        className="formal-lanyard-static"
        onClick={flipCard}
        onPointerDown={startDrag}
        onPointerMove={moveCard}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        aria-label={en ? "Flip or drag lanyard card" : "Balik atau tarik kartu lanyard"}
        aria-pressed={flipped}
      >
        <img
          src={frontImage}
          alt={en ? "Syahtri Diva portfolio ID badge front" : "Kartu lanyard portofolio Syahtri Diva sisi depan"}
          aria-hidden={flipped}
          width={400}
          height={563}
          fetchPriority="high"
          draggable={false}
        />
        <img
          src={backImage}
          alt={en ? "Back of the lanyard card" : "Sisi belakang kartu lanyard"}
          aria-hidden={!flipped}
          width={400}
          height={563}
          loading="lazy"
          draggable={false}
        />
      </button>

      {motion ? (
        <Lanyard
          frontImage={frontImage}
          backImage={backImage}
          cardColor="#e8edf5"
          strapColor="#333333"
          metal="silver"
          finish="glossy"
          size={0.54}
          strapLength={0.62}
          strapWidth={0.58}
          elasticity={0.72}
          damping={0.4}
          breeze={0.04}
          intro={false}
        />
      ) : null}
    </div>
  );
}
