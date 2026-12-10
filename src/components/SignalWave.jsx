import { useEffect, useRef } from "react";
import { isMotionPaused, subscribeMotion } from "../motion";

// The page motif: a raw, noisy signal (amber) passes a gate and comes out as
// a clean, checked one (mint). Drawn on canvas, paused when out of view.
const AMBER = "240, 179, 74";
const MINT = "88, 214, 169";
const GATE = 0.56;

function rawY(x, t) {
  return (
    Math.sin(x * 0.021 + t * 1.3) * 0.42 +
    Math.sin(x * 0.057 - t * 2.1) * 0.26 +
    Math.sin(x * 0.131 + t * 3.7) * 0.2 +
    Math.sin(x * 0.29 - t * 5.3) * 0.12
  );
}

function cleanY(x, t) {
  return Math.sin(x * 0.021 + t * 1.3) * 0.5;
}

export default function SignalWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frame = 0;
    let isVisible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const line = (from, to, fn, t, color, alpha, lineWidth) => {
      const mid = height / 2;
      const amp = height * 0.36;
      ctx.beginPath();
      for (let x = from; x <= to; x += 2) {
        const y = mid + fn(x, t) * amp;
        if (x === from) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${color}, ${alpha})`;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const draw = (ms) => {
      const t = ms / 1000;
      const gateX = Math.round(width * GATE);
      const mid = height / 2;
      ctx.clearRect(0, 0, width, height);

      // Raw side: three overlapping takes of the same noisy signal.
      line(0, gateX, rawY, t, AMBER, 0.85, 1.6);
      line(0, gateX, rawY, t + 0.35, AMBER, 0.3, 1);
      line(0, gateX, rawY, t - 0.5, AMBER, 0.16, 1);

      // Checked side: one clean line with a soft glow.
      ctx.shadowColor = `rgba(${MINT}, 0.7)`;
      ctx.shadowBlur = 14;
      line(gateX, width, cleanY, t, MINT, 0.95, 2);
      ctx.shadowBlur = 0;

      // Check marks ride along the clean signal.
      const spacing = 120;
      const offset = (t * 28) % spacing;
      ctx.strokeStyle = `rgba(${MINT}, 0.75)`;
      ctx.lineWidth = 1.5;
      for (let x = gateX + spacing - offset; x < width - 12; x += spacing) {
        const y = mid + cleanY(x, t) * height * 0.36 - 20;
        ctx.beginPath();
        ctx.moveTo(x - 5, y);
        ctx.lineTo(x - 1, y + 4);
        ctx.lineTo(x + 6, y - 5);
        ctx.stroke();
      }

      // The gate.
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(246, 242, 234, 0)");
      grad.addColorStop(0.5, "rgba(246, 242, 234, 0.7)");
      grad.addColorStop(1, "rgba(246, 242, 234, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(gateX - 0.5, 0, 1, height);
    };

    const loop = (ms) => {
      draw(ms);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (!isMotionPaused() && isVisible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    resize();
    draw(4000);
    start();

    const onResize = () => {
      resize();
      draw(4000);
    };
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      start();
    });
    io.observe(canvas);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    const unsubscribe = subscribeMotion(start);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      unsubscribe();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative">
      <canvas ref={canvasRef} className="block h-28 w-full sm:h-40" />
      <div className="wrap relative">
        <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-mist sm:text-[13px]/4">
          <span>The demo</span>
          <span className="text-mint">Evaluated and checked</span>
        </div>
      </div>
    </div>
  );
}
