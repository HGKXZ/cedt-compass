'use client'
import { useEffect, useRef } from "react";
import { getTokens } from "./tokens";

const BANGKOK_OFFSET = 7 * 60 * 60 * 1000; // UTC+7, no daylight saving
const RECHECK_MS = 60 * 1000;

// Every year, Bangkok time: from 25 December 00:00 until 2 January 00:00.
function getSeason(now) {
  const year = new Date(now + BANGKOK_OFFSET).getUTCFullYear();
  const end = Date.UTC(year, 0, 2) - BANGKOK_OFFSET;
  const start = Date.UTC(year, 11, 25) - BANGKOK_OFFSET;
  return { active: now < end || now >= start, start };
}

// Development only: open /?snow to see the snow on any date.
function isPreview() {
  return process.env.NODE_ENV === "development" && new URLSearchParams(window.location.search).has("snow");
}

function createFlakes() {
  return Array.from({ length: 80 }, () => ({
    x: Math.random(),
    y: Math.random() - 1, // start above screen
    r: 1 + Math.random() * 2.5,
    speed: 0.03 + Math.random() * 0.06, // screen heights per second
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function Snow({ theme }) {
  const ref = useRef(null);
  const color = useRef("");

  useEffect(() => {
    color.current = getTokens(theme).snow;
  }, [theme]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preview = isPreview();
    let timer;
    let frame;
    let last;
    let flakes;

    const shouldSnow = () => !reducedMotion.matches && (preview || getSeason(Date.now()).active);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!shouldSnow()) {
        window.removeEventListener("resize", resize);
        wait();
        return;
      }
      const dt = Math.min((now - (last ?? now)) / 1000, 0.05);
      last = now;
      ctx.fillStyle = color.current;
      for (const f of flakes) {
        f.y += f.speed * dt;
        if (f.y > 1) f.y = -0.02;
        const x = f.x * canvas.width + Math.sin(now / 1000 + f.phase) * 15;
        ctx.beginPath();
        ctx.arc(x, f.y * canvas.height, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    // Rechecks in short steps: one long setTimeout overflows after 24.8 days
    // and runs late if the computer sleeps.
    const wait = () => {
      if (shouldSnow()) {
        flakes = createFlakes();
        last = undefined;
        resize();
        window.addEventListener("resize", resize);
        frame = requestAnimationFrame(draw);
        return;
      }
      const untilStart = getSeason(Date.now()).start - Date.now();
      timer = setTimeout(wait, untilStart > 0 ? Math.min(untilStart, RECHECK_MS) : RECHECK_MS);
    };

    wait();

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50" />;
}
