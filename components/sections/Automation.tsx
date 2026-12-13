"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Boxes, FileCheck2, PackageCheck, Pause, Play, Sparkles, Truck } from "lucide-react";
import styles from "./Automation.module.css";

const period = 13500;
const stages = ["message", "stock", "draft", "approved", "dispatch", "received", "confirmed"] as const;
const startTimes = [0, 2550, 4700, 6200, 7650, 10100, 11500];

// The last route carries the customer's confirmation back to WhatsApp.
const routes = [
  { d: "M110 75 V190 Q110 245 165 245 H253", start: 500, duration: 1100 },
  { d: "M345 245 H453 Q505 245 505 193 V100", start: 1600, duration: 950 },
  { d: "M505 100 V193 Q505 245 453 245 H345", start: 2900, duration: 900 },
  { d: "M335 260 Q395 260 395 319 Q395 366 448 366 H514", start: 3800, duration: 900 },
  { d: "M508 370 V465 Q508 510 463 510 H326", start: 6450, duration: 1200 },
  { d: "M220 510 H130 Q66 510 66 446 V364", start: 8150, duration: 1950 },
  { d: "M42 362 V80", start: 10500, duration: 1000 },
];
const circle = Math.PI * 2;

// Each closed fiber wraps around the same axis. Offsetting the phase between
// strands makes the front and back surfaces cross as the bundle turns.
function drawCore(ctx: CanvasRenderingContext2D, seconds: number) {
  ctx.clearRect(-200, -200, 400, 400);
  const palette = ctx.createLinearGradient(-105, -90, 115, 90);
  palette.addColorStop(0, "#00caff");
  palette.addColorStop(0.42, "#00ffa6");
  palette.addColorStop(0.74, "#aaff28");
  palette.addColorStop(1, "#ffcb39");
  ctx.strokeStyle = palette;
  ctx.globalCompositeOperation = "lighter";
  const spin = seconds * 0.55;
  for (let strand = 0; strand < 82; strand++) {
    const offset = circle * strand / 82;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const a = circle * i / 160;
      const wave = offset + 2 * a + spin;
      const radius = 103 + 28 * Math.cos(wave) + 12 * Math.sin(3 * a - spin);
      const z = 32 * Math.sin(wave) + 22 * Math.cos(3 * a + spin);
      const scale = 460 / (460 - z);
      const x = radius * Math.cos(a);
      const y = radius * Math.sin(a);
      ctx.lineTo(scale * (x + z * 0.38), scale * (y * 0.92 + z * 0.47));
    }
    ctx.closePath();
    ctx.globalAlpha = 0.36 + 0.17 * Math.cos(offset - spin);
    ctx.lineWidth = strand % 9 === 0 ? 2.2 : 1.05;
    ctx.stroke();
  }
  // Distribute motes deterministically so the paused frame is stable.
  for (let i = 1; i <= 210; i++) {
    const a = i * 2.4 + seconds * (0.08 + (i % 8) * 0.012);
    const r = 68 + (i * 73 % 119) + 6 * Math.sin(a * 4);
    ctx.globalAlpha = (0.55 + 0.42 * Math.cos(i + seconds * 2)) * (1 - r / 210);
    ctx.fillStyle = i % 3 ? "#baff9a" : "#63ffea";
    const size = 1 + i % 4 * 0.48;
    ctx.fillRect(r * Math.cos(a), r * Math.sin(a), size, size);
  }
}

export function Automation() {
  const t = useTranslations("automation");
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const truck = useRef<SVGGElement>(null);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const running = playing ?? !reduced;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(preference.matches);
      setPlaying(null);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const figure = root.current;
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !figure) return;
    ctx.setTransform(2, 0, 0, 2, 400, 400);
    const paths = figure.querySelectorAll<SVGPathElement>("[data-signal]");
    const road = paths[5];
    const distance = road.getTotalLength();
    let previous = -1;
    const render = () => {
      const time = elapsed.current;
      // Show the outcome at rest for visitors who prefer reduced motion.
      const phase = reduced && playing === null ? period - 1 : time % period;
      const next = startTimes.filter(start => start <= phase).length - 1;
      if (previous !== next) {
        previous = next;
        setStage(next);
      }
      drawCore(ctx, time / 1000);
      paths.forEach((path, i) => {
        const progress = (phase - routes[i].start) / routes[i].duration;
        if (i === 5 && truck.current) {
          const visible = progress > 0.06 && progress < 0.84;
          truck.current.style.opacity = visible ? "1" : "0";
          if (visible) {
            const { x, y } = road.getPointAtLength(progress * distance);
            truck.current.setAttribute("transform", `translate(${x} ${y})`);
          }
        }
        path.style.strokeDashoffset = String(0.22 - 1.22 * progress);
        path.style.opacity = progress < 0 || progress > 1 ? "0" : "1";
      });
    };
    render();
    if (!running) return;
    let frame = 0;
    let last = 0;
    function tick(now: number) {
      if (now - last >= 32) {
        elapsed.current += Math.min(60, now - last);
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(figure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running, reduced, playing]);

  return (
    <figure data-step={stages[stage]} className={styles.flow} aria-label={t("label")} ref={root}>
      <svg className={styles.tracks} viewBox="0 0 600 560" fill="none" aria-hidden="true">
        {routes.map(({d}, i) => (
          <g key={d}>
            {i !== 2 && <path d={d} stroke="#83f6ca" strokeOpacity=".52" strokeWidth="1.6" />}
            <path d={d} data-signal="" pathLength="1" strokeDasharray=".22 2" strokeLinecap="round" />
          </g>
        ))}
        <g ref={truck} className={styles.truck}>
          <circle r="22" fill="#d5fa8b" />
          <Truck x="-13" y="-13" width="26" height="26" color="#10291f" transform="scale(-1 1)" />
        </g>
      </svg>
      <canvas ref={canvas} className={styles.core} width="800" height="800" aria-hidden="true" />
      <Sparkles className={styles.spark} aria-hidden="true" strokeWidth={1.5} />
      <div className={styles.message}>
        <Image src="/integrations/whatsapp.svg" width={32} height={32} alt="" />
        <div><small>WhatsApp</small>{t(stage === 6 ? "thanks" : "request")}</div>
      </div>
      <div className={styles.stock}>
        <Boxes aria-hidden="true" />
        <div><small>{t("stock")}</small>{t("available")}</div>
      </div>
      <div className={styles.draft}>
        <FileCheck2 aria-hidden="true" />
        <div><small>{t("draft")}</small>{t(stage >= 3 ? "approved" : "approval")}</div>
      </div>
      <div className={styles.dispatch}>
        <Truck aria-hidden="true" />
        <div><small>{t("warehouse")}</small>{t(stage >= 5 ? "shipped" : stage === 4 ? "sent" : "dispatch")}</div>
      </div>
      <div className={styles.received}>
        <PackageCheck aria-hidden="true" />
        <div><small>{t("customer")}</small>{t(stage >= 5 ? "received" : "delivery")}</div>
      </div>
      <button className={styles.control} onClick={() => setPlaying(!running)}
        type="button" aria-label={t(running ? "pause" : "play")}>
        {running ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
      </button>
    </figure>
  );
}
