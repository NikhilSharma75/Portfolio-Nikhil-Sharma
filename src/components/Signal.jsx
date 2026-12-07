import { useEffect, useRef } from "react";

/* An oscilloscope trace. Pointer x tunes frequency, pointer y sets amplitude. */
export default function Signal() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, t = 0;
    const target = { x: 0.5, y: 0.4 };
    const cur = { x: 0.5, y: 0.4 };
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };

    const draw = () => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      t += reduce ? 0 : 0.012;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = css("--grid"); ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 56) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
      for (let y = 0; y <= h; y += 56) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
      ctx.stroke();

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, css("--blue"));
      grad.addColorStop(0.5, css("--cyan"));
      grad.addColorStop(1, css("--gold"));
      const mid = h * 0.66;
      const amp = 16 + (1 - cur.y) * h * 0.2;
      const freq = 0.006 + cur.x * 0.012;

      [
        { a: 0.35, p: 1.9, o: 0.25, lw: 1.5 },
        { a: 0.6, p: 1.1, o: 0.45, lw: 1.75 },
        { a: 1, p: 0, o: 1, lw: 3.5 },
      ].forEach((L, i) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const env = Math.sin((x / w) * Math.PI);
          const y =
            mid +
            Math.sin(x * freq + t * (2 + i * 0.4) + L.p) * amp * L.a * env +
            Math.sin(x * freq * 2.7 - t * 1.3) * amp * 0.18 * L.a * env;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = L.o;
        ctx.lineWidth = L.lw;
        ctx.shadowColor = css("--glow");
        ctx.shadowBlur = i === 2 ? 20 : 0;
        ctx.stroke();
      });
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    let obs;
    if (reduce) {
      window.addEventListener("pointermove", draw);
      obs = new MutationObserver(draw);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointermove", draw);
      if (obs) obs.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="signal" aria-hidden="true" />;
}
