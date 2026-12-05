import { useEffect, useRef } from 'react';
import { seededRandom } from '../lib/golden';
import { prefersReducedMotion } from '../lib/motion';

interface Node { x: number; y: number; vx: number; vy: number }
interface Pulse { a: number; b: number; t: number }

const LINK_DIST = 150;
const CURSOR_DIST = 180;

/**
 * Decorative "neural network": drifting nodes, edges between close nodes, nodes light up near the
 * cursor and small pulses travel along edges like a forward pass. Pure canvas, aria-hidden.
 * With prefers-reduced-motion only one static frame is drawn.
 */
export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduced = prefersReducedMotion();
    const random = seededRandom(1618);
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let edges: Array<[number, number]> = [];
    let cursor: { x: number; y: number } | null = null;
    let raf = 0;
    let running = false;
    let inView = false; // the animation runs only when the hero is visible AND the tab is visible (review R-15)
    let lastPulse = 0;
    let colors = { node: '', edge: '', accent: '' };

    const readColors = () => {
      const style = getComputedStyle(canvas);
      colors = {
        node: style.getPropertyValue('--nn-node').trim() || 'rgba(232,230,223,0.45)',
        edge: style.getPropertyValue('--nn-edge').trim() || 'rgba(232,230,223,0.09)',
        accent: style.getPropertyValue('--gold').trim() || '#d9a94e',
      };
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(70, Math.round((width * height) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: random() * width,
        y: random() * height,
        vx: (random() - 0.5) * 0.18,
        vy: (random() - 0.5) * 0.18,
      }));
      pulses = [];
      draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      edges = [];
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            edges.push([i, j]);
            ctx.strokeStyle = colors.edge;
            ctx.globalAlpha = 1 - d / LINK_DIST;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      for (const n of nodes) {
        let near = 0;
        if (cursor) {
          const d = Math.hypot(n.x - cursor.x, n.y - cursor.y);
          if (d < CURSOR_DIST) {
            near = 1 - d / CURSOR_DIST;
            ctx.strokeStyle = colors.accent;
            ctx.globalAlpha = near * 0.45;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(cursor.x, cursor.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = near > 0 ? colors.accent : colors.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6 + near * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && edges.length > 0 && time - lastPulse > 450) {
        const [a, b] = edges[Math.floor(Math.random() * edges.length)];
        pulses.push({ a, b, t: 0 });
        lastPulse = time;
      }
      ctx.fillStyle = colors.accent;
      pulses = pulses.filter((p) => p.t <= 1 && nodes[p.a] && nodes[p.b]);
      for (const p of pulses) {
        const x = nodes[p.a].x + (nodes[p.b].x - nodes[p.a].x) * p.t;
        const y = nodes[p.a].y + (nodes[p.b].y - nodes[p.a].y) * p.t;
        ctx.globalAlpha = Math.sin(p.t * Math.PI);
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        p.t += 0.012;
      }
      ctx.globalAlpha = 1;
    };

    const step = (time: number) => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      draw(time);
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (reduced || running || document.hidden || !inView) return;
      running = true;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (reduced) draw(0);
    };
    const onLeave = () => {
      cursor = null;
      if (reduced) draw(0);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onTheme = () => {
      readColors();
      draw(0);
    };

    readColors();
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const visibilityObserver = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView) start();
      else stop();
    });
    visibilityObserver.observe(host);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('themechange', onTheme);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('themechange', onTheme);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-bg" aria-hidden="true" />;
}
