"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; layer: number; index: number };
type Pulse = { t: number; speed: number };
type Edge = { src: number; dst: number; pulses: Pulse[] };
type Network = { nodes: Node[]; edges: Edge[] };

const LAYERS = 6;
const MIN_NODES_PER_LAYER = 3;
const MAX_NODES_PER_LAYER = 5;
const EDGE_OPACITY = 0.08;
const PULSE_RADIUS = 2;
const NODE_RADIUS = 2;
const COLOR = "0, 255, 136";

function generateNetwork(w: number, h: number): Network {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  let nodeIndex = 0;
  const layerW = w / (LAYERS + 1);

  for (let l = 0; l < LAYERS; l++) {
    const count =
      MIN_NODES_PER_LAYER +
      Math.floor(Math.random() * (MAX_NODES_PER_LAYER - MIN_NODES_PER_LAYER + 1));
    const spacing = h / (count + 1);
    for (let n = 0; n < count; n++) {
      const x = layerW * (l + 1) + (Math.random() - 0.5) * layerW * 0.35;
      const y = spacing * (n + 1) + (Math.random() - 0.5) * spacing * 0.3;
      nodes.push({
        x: Math.max(5, Math.min(w - 5, x)),
        y: Math.max(5, Math.min(h - 5, y)),
        layer: l,
        index: nodeIndex++,
      });
    }
  }

  const byLayer = new Map<number, number[]>();
  for (const n of nodes) {
    const list = byLayer.get(n.layer) || [];
    list.push(n.index);
    byLayer.set(n.layer, list);
  }

  for (let l = 0; l < LAYERS - 1; l++) {
    const src = byLayer.get(l) || [];
    const dst = byLayer.get(l + 1) || [];
    for (const s of src) {
      const count = 1 + Math.floor(Math.random() * 2);
      const shuffled = [...dst].sort(() => Math.random() - 0.5);
      for (let c = 0; c < Math.min(count, shuffled.length); c++) {
        const pCount = 1 + Math.floor(Math.random() * 2);
        edges.push({
          src: s,
          dst: shuffled[c],
          pulses: Array.from({ length: pCount }, () => ({
            t: Math.random(),
            speed: 0.12 + Math.random() * 0.08,
          })),
        });
      }
    }
  }

  for (let l = 0; l < LAYERS - 2; l++) {
    const src = byLayer.get(l) || [];
    const dst = byLayer.get(l + 2) || [];
    for (const s of src) {
      if (Math.random() > 0.25) continue;
      const d = dst[Math.floor(Math.random() * dst.length)];
      if (d !== undefined) {
        edges.push({
          src: s,
          dst: d,
          pulses: [{ t: Math.random(), speed: 0.18 + Math.random() * 0.08 }],
        });
      }
    }
  }

  return { nodes, edges };
}

export function CanvasWaveform({
  lineColor = "#00FF88",
}: {
  lineColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -1, y: -1 });
  const phaseRef = useRef(0);
  const frameRef = useRef(0);
  const scrollRef = useRef(0);
  const isVisibleRef = useRef(true);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const netRef = useRef<Network>({ nodes: [], edges: [] });
  const lastSizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dpr = window.devicePixelRatio || 1;

    if (prefersReduced) {
      const drawStatic = () => {
        const rect = container.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w === 0 || h === 0) return;

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);

        const net = generateNetwork(w, h);
        ctx.strokeStyle = `rgba(${COLOR}, ${EDGE_OPACITY})`;
        ctx.lineWidth = 1;
        for (const edge of net.edges) {
          const src = net.nodes[edge.src];
          const dst = net.nodes[edge.dst];
          ctx.beginPath();
          ctx.moveTo(src.x, src.y);
          ctx.lineTo(dst.x, dst.y);
          ctx.stroke();
        }
        for (const n of net.nodes) {
          ctx.fillStyle = `rgba(${COLOR}, 0.3)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, NODE_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawStatic();
      const ro = new ResizeObserver(drawStatic);
      ro.observe(container);
      return () => ro.disconnect();
    }

    const offscreen = document.createElement("canvas");
    offscreenRef.current = offscreen;
    const offCtx = offscreen.getContext("2d")!;

    const onMouse = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    const onScroll = () => {
      scrollRef.current =
        window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !frameRef.current) {
          lastTime = 0;
          frameRef.current = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    let lastTime = 0;

    const render = (time: number) => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      const { w: lw, h: lh } = lastSizeRef.current;
      if (Math.abs(w - lw) > 1 || Math.abs(h - lh) > 1) {
        netRef.current = generateNetwork(w, h);
        lastSizeRef.current = { w, h };
      }

      if (!lastTime) lastTime = time;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const scrollBoost = 1 + scrollRef.current * 1.5;
      phaseRef.current += dt * scrollBoost;

      const net = netRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      let nearIdx = -1;
      let nearDist = Infinity;
      if (mx >= 0) {
        for (const n of net.nodes) {
          const dx = n.x / w - mx;
          const dy = n.y / h - my;
          const d = dx * dx + dy * dy;
          if (d < nearDist) {
            nearDist = d;
            nearIdx = n.index;
          }
        }
      }

      const highlightSet = new Set<number>();
      if (nearIdx >= 0 && nearDist < 0.03) {
        for (const edge of net.edges) {
          if (edge.src === nearIdx) {
            highlightSet.add(edge.src);
            highlightSet.add(edge.dst);
          }
          if (edge.dst === nearIdx) {
            highlightSet.add(edge.src);
            highlightSet.add(edge.dst);
          }
        }
      }

      offscreen.width = w * dpr;
      offscreen.height = h * dpr;
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.clearRect(0, 0, w, h);

      for (const edge of net.edges) {
        const src = net.nodes[edge.src];
        const dst = net.nodes[edge.dst];
        const highlighted = highlightSet.has(edge.src) || highlightSet.has(edge.dst);
        const baseOp = highlighted ? 0.25 : EDGE_OPACITY;

        offCtx.strokeStyle = `rgba(${COLOR}, ${baseOp})`;
        offCtx.lineWidth = highlighted ? 1.5 : 1;
        offCtx.beginPath();
        offCtx.moveTo(src.x, src.y);
        offCtx.lineTo(dst.x, dst.y);
        offCtx.stroke();
      }

      for (const n of net.nodes) {
        const highlighted = highlightSet.has(n.index);
        offCtx.fillStyle = `rgba(${COLOR}, ${highlighted ? 0.6 : 0.15})`;
        offCtx.beginPath();
        offCtx.arc(n.x, n.y, highlighted ? NODE_RADIUS * 1.5 : NODE_RADIUS, 0, Math.PI * 2);
        offCtx.fill();
      }

      for (const edge of net.edges) {
        const src = net.nodes[edge.src];
        const dst = net.nodes[edge.dst];
        const highlighted = highlightSet.has(edge.src) || highlightSet.has(edge.dst);
        for (const pulse of edge.pulses) {
          pulse.t += dt * pulse.speed * scrollBoost;
          if (pulse.t >= 1) pulse.t -= 1;
          const px = src.x + (dst.x - src.x) * pulse.t;
          const py = src.y + (dst.y - src.y) * pulse.t;
          offCtx.fillStyle = `rgba(${COLOR}, ${highlighted ? 1 : 0.7})`;
          offCtx.beginPath();
          offCtx.arc(px, py, highlighted ? PULSE_RADIUS * 1.5 : PULSE_RADIUS, 0, Math.PI * 2);
          offCtx.fill();
          if (highlighted) {
            offCtx.fillStyle = `rgba(${COLOR}, 0.3)`;
            offCtx.beginPath();
            offCtx.arc(px, py, PULSE_RADIUS * 3, 0, Math.PI * 2);
            offCtx.fill();
          }
        }
      }

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.filter = "blur(5px)";
      ctx.globalAlpha = 0.12;
      ctx.drawImage(offscreen, 0, 0);

      ctx.filter = "none";
      ctx.globalAlpha = 0.4;
      ctx.drawImage(offscreen, 0, 0);
    };

    const tick = (time: number) => {
      if (!isVisibleRef.current) {
        frameRef.current = 0;
        return;
      }
      render(time);
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [lineColor]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
