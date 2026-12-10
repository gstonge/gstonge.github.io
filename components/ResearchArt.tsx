import type { ResearchArt as Art } from "@/lib/types";

// Placeholder illustrations for research areas, drawn in the accent color.
// Deterministic (seeded) so server and client render identically.
// Replace by setting `image:` on the area in _data/research.yml.

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const W = 400;
const H = 300;

function Networks() {
  // Structure only: all nodes hollow (filled nodes are reserved for "infected" in other areas).
  const r = rng(7);
  const nodes = Array.from({ length: 34 }, () => ({
    x: 30 + r() * (W - 60),
    y: 30 + r() * (H - 60),
  }));
  const edges: [number, number][] = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (j > i && d < 85 && r() < 0.75) edges.push([i, j]);
    }),
  );
  const deg = nodes.map((_, i) => edges.filter((e) => e.includes(i)).length);
  return (
    <>
      {edges.map(([i, j]) => (
        <line
          key={`${i}-${j}`}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke="var(--accent)"
          strokeOpacity={0.35}
          strokeWidth={1.2}
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={3 + deg[i] * 0.9}
          fill="var(--background)"
          stroke="var(--accent)"
          strokeWidth={1.5}
        />
      ))}
    </>
  );
}

function Contagion() {
  // A network with ordinary pairwise links plus a few group interactions (hyperedges),
  // two of which overlap. Filled = infected: the contagion has taken over one group,
  // is entering the overlapping one, and leaks out through pairwise links.
  const nodes: { x: number; y: number; inf?: boolean }[] = [
    { x: 95, y: 108, inf: true }, // 0  group A
    { x: 132, y: 96, inf: true }, // 1  group A
    { x: 108, y: 146, inf: true }, // 2  group A
    { x: 154, y: 132, inf: true }, // 3  shared by A and B
    { x: 202, y: 118, inf: true }, // 4  group B
    { x: 214, y: 162 }, // 5  group B
    { x: 276, y: 186 }, // 6  group C
    { x: 310, y: 176 }, // 7  group C
    { x: 302, y: 222 }, // 8  group C
    { x: 266, y: 226 }, // 9  group C
    { x: 58, y: 200, inf: true }, // 10
    { x: 116, y: 238 }, // 11
    { x: 182, y: 218, inf: true }, // 12
    { x: 238, y: 66 }, // 13
    { x: 302, y: 92 }, // 14
    { x: 348, y: 132 }, // 15
    { x: 168, y: 52, inf: true }, // 16
    { x: 350, y: 246 }, // 17
    { x: 56, y: 62 }, // 18
  ];
  const links: [number, number][] = [
    [2, 10], [10, 11], [11, 12], [12, 5], [12, 9], [4, 13], [13, 16], [16, 1],
    [13, 14], [14, 15], [15, 7], [8, 17], [0, 18], [5, 6], [2, 12],
    [16, 18], [3, 12], [15, 17], [14, 7], [11, 2], // a few more pairwise links
    [0, 1], [1, 3], [4, 5], [6, 7], [8, 9], // links inside groups
  ];
  const groups = [
    { cx: 122, cy: 122, rx: 54, ry: 42, rot: -8, inf: 1 }, // A: fully infected
    { cx: 190, cy: 140, rx: 46, ry: 35, rot: 10, inf: 0.6 }, // B: being invaded
    { cx: 288, cy: 202, rx: 46, ry: 39, rot: 0, inf: 0 }, // C: not yet reached
  ];
  return (
    <>
      {groups.map((g, k) => (
        <ellipse
          key={k}
          cx={g.cx}
          cy={g.cy}
          rx={g.rx}
          ry={g.ry}
          transform={`rotate(${g.rot} ${g.cx} ${g.cy})`}
          fill="var(--accent)"
          fillOpacity={0.07 + g.inf * 0.13}
          stroke="var(--accent)"
          strokeOpacity={0.45}
          strokeDasharray="4 4"
        />
      ))}
      {links.map(([i, j]) => (
        <line
          key={`${i}-${j}`}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke="var(--accent)"
          strokeOpacity={0.4}
          strokeWidth={1.3}
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={6}
          fill={n.inf ? "var(--accent)" : "var(--background)"}
          stroke="var(--accent)"
          strokeWidth={1.5}
        />
      ))}
    </>
  );
}

function Surveillance() {
  const r = rng(3);
  // spread the drawing out a bit around the center
  const SX = 1.15;
  const SY = 1.12;
  const spread = (x: number, y: number) => ({ x: 200 + (x - 200) * SX, y: 150 + (y - 150) * SY });
  // dotted "globe"
  const dots: { x: number; y: number }[] = [];
  for (let y = 150 - 110 * SY; y <= 150 + 110 * SY; y += 12)
    for (let x = 200 - 140 * SX; x <= 200 + 140 * SX; x += 12) {
      const dx = (x - 200) / (140 * SX);
      const dy = (y - 150) / (110 * SY);
      if (dx * dx + dy * dy < 1 && r() < 0.55) dots.push({ x, y });
    }
  // s: sentinel site (radar rings); inf: infected (filled)
  const hubs: { x: number; y: number; s?: boolean; inf?: boolean }[] = [
    { ...spread(110, 110), s: true, inf: true },
    { ...spread(180, 85) },
    { ...spread(265, 105), s: true },
    { ...spread(300, 175) },
    { ...spread(215, 205), s: true, inf: true },
    { ...spread(130, 190) },
  ];
  // Population density: extra dots (half-step offset grid) around each airport, and dots get
  // darker closer to an airport, like population centers served by it.
  const nearest = (x: number, y: number) => Math.min(...hubs.map((h) => Math.hypot(x - h.x, y - h.y)));
  for (let y = 150 - 110 * SY + 6; y <= 150 + 110 * SY; y += 12)
    for (let x = 200 - 140 * SX + 6; x <= 200 + 140 * SX; x += 12) {
      const dx = (x - 200) / (140 * SX);
      const dy = (y - 150) / (110 * SY);
      if (dx * dx + dy * dy < 1 && nearest(x, y) < 32 && r() < 0.85) dots.push({ x, y });
    }
  const dotOpacity = (x: number, y: number) => 0.18 + 0.32 * Math.exp(-((nearest(x, y) / 24) ** 2));
  // Directed mobility flows [from, to, weight]. Reciprocal flows curve on opposite sides.
  const flows: [number, number, number][] = [
    [0, 1, 2.2], [1, 0, 1], [1, 2, 1.4], [2, 3, 2.6], [3, 4, 1.2], [4, 5, 1],
    [5, 0, 1.8], [0, 4, 2.4], [4, 0, 1.1], [2, 4, 1.6], [4, 2, 0.8], [1, 4, 0.8],
  ];
  const gap = 9; // keep arrowheads off the node markers
  return (
    <>
      <defs>
        <marker
          id="flow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="4.5"
          markerHeight="4.5"
          orient="auto-start-reverse"
        >
          <path d="M0,1 L9,5 L0,9 z" fill="var(--accent)" fillOpacity={0.75} />
        </marker>
      </defs>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={1.6} fill="var(--accent)" fillOpacity={dotOpacity(d.x, d.y)} />
      ))}
      {flows.map(([i, j, w]) => {
        const a = hubs[i];
        const b = hubs[j];
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        // control point: perpendicular offset to the left of the direction of travel
        const k = 0.18 * len;
        const cx = (a.x + b.x) / 2 + ((b.y - a.y) / len) * k;
        const cy = (a.y + b.y) / 2 - ((b.x - a.x) / len) * k;
        const pull = (p: { x: number; y: number }) => {
          const d = Math.hypot(cx - p.x, cy - p.y);
          return { x: p.x + ((cx - p.x) / d) * gap, y: p.y + ((cy - p.y) / d) * gap };
        };
        const s = pull(a);
        const e = pull(b);
        return (
          <path
            key={`${i}-${j}`}
            d={`M${s.x},${s.y} Q${cx},${cy} ${e.x},${e.y}`}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={0.5}
            strokeWidth={w}
            strokeLinecap="round"
            markerEnd="url(#flow-arrow)"
          />
        );
      })}
      {hubs.map((h, i) => (
        <g key={i}>
          {h.s && (
            <>
              <circle cx={h.x} cy={h.y} r={20} fill="none" stroke="var(--accent)" strokeOpacity={0.25} />
              <circle cx={h.x} cy={h.y} r={12} fill="none" stroke="var(--accent)" strokeOpacity={0.45} />
            </>
          )}
          <circle
            cx={h.x}
            cy={h.y}
            r={5}
            fill={h.inf ? "var(--accent)" : "var(--background)"}
            stroke="var(--accent)"
            strokeWidth={1.5}
          />
        </g>
      ))}
    </>
  );
}

function Forecasting() {
  const r = rng(5);
  const peak = 255;
  const now = 200; // forecast made on the rising side, before the peak
  const axis = 250;
  const curve = (x: number) => 230 - 140 * Math.exp(-(((x - peak) / 75) ** 2));
  const step = 13.5;
  // Count-like noise: Gaussian with a standard deviation that grows like sqrt(cases),
  // as for Poisson counts (cases = height above the axis).
  const gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const noisy = (y: number) => y + 0.7 * Math.sqrt(Math.max(axis - y, 0)) * gauss();
  // observed data up to "now" (filled), held-out data after it (white faces)
  const obs = Array.from({ length: 12 }, (_, i) => {
    const x = 40 + i * step;
    return { x, y: noisy(curve(x)) };
  });
  const held = Array.from({ length: 9 }, (_, i) => {
    const x = now + 8 + i * step;
    return { x, y: noisy(curve(x) + 30 * Math.sin((x - now) / 45)) }; // slight bias vs. the median
  });
  // forecast: median + nested prediction intervals (half-widths of the outer band).
  // Already visible at the first horizon, widens monotonically up to the peak (the most
  // uncertain part), then narrows only slightly: still clearly uncertain at the end.
  const end = 370; // shape parameter: the band keeps the shape it had over the full horizon
  const cut = now + 8 + 8 * step; // ...but the series is drawn only up to the last held-out point
  const fut = [...Array.from({ length: Math.floor((cut - now) / 5) + 1 }, (_, i) => now + i * 5), cut];
  const sx = 1.15; // horizontal stretch (makes the drawing a bit wider)
  const X = (x: number) => 30 + (x - 30) * sx;
  const shift = W / 2 - (30 + X(cut + 10)) / 2; // re-center the drawing
  const w0 = 22; // first horizon
  const wPeak = 58; // at the peak
  const wEnd = 38; // last horizon
  const smooth = (t: number) => t * t * (3 - 2 * t); // smoothstep: flat at both ends
  const easeOut = (t: number) => t * (2 - t); // grows right from the start, flat at the peak
  const taperFrom = 295; // narrowing starts around the last 6 held-out points
  const taper = (x: number) => (x <= taperFrom ? 1 : 1 - 0.25 * smooth((x - taperFrom) / (end - taperFrom)));
  const width = (x: number, scale: number) =>
    scale *
    taper(x) *
    (8 + // a little more uncertainty everywhere
    (x <= peak
      ? w0 + (wPeak - w0) * easeOut((x - now) / (peak - now))
      : wPeak -
        (wPeak - wEnd) * smooth((x - peak) / (end - peak)) +
        6 * Math.sin(Math.PI * ((x - peak) / (end - peak))))); // a bit wider between peak and end
  // Bottom of the light (outer) band: the symmetric lower edge with a small, smooth correction
  // that pulls it up a little (slightly at the start and peak, more toward the end).
  const bottomAdj = (x: number) =>
    x <= peak
      ? -5 -
        2 * smooth((x - now) / (peak - now)) - // -5 at the first horizon -> -7 at the peak
        5 * 6.75 * ((x - now) / (peak - now)) * (1 - (x - now) / (peak - now)) ** 2 // steeper early rise, same start/peak
      : -7 - 9 * smooth((x - peak) / (end - peak)); // -7 at the peak -> -16 at the end
  const outerBottom = (x: number) => Math.min(axis, curve(x) + width(x, 1) + bottomAdj(x));
  const band = (scale: number) => {
    const up = fut.map((x) => `${X(x)},${curve(x) - width(x, scale)}`);
    const lo = [...fut]
      .reverse()
      .map((x) => `${X(x)},${scale === 1 ? outerBottom(x) : Math.min(axis, curve(x) + width(x, scale))}`);
    return [...up, ...lo].join(" ");
  };
  return (
    <g transform={`translate(${shift} 0)`}>
      <line x1={30} y1={axis} x2={X(cut + 10)} y2={axis} stroke="var(--accent)" strokeOpacity={0.3} />
      <polygon points={band(1)} fill="var(--accent)" fillOpacity={0.12} />
      <polygon points={band(0.42)} fill="var(--accent)" fillOpacity={0.2} />
      <polyline
        points={fut.map((x) => `${X(x)},${curve(x)}`).join(" ")}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2}
        strokeDasharray="5 4"
      />
      <line x1={X(now)} y1={40} x2={X(now)} y2={axis} stroke="var(--accent)" strokeOpacity={0.45} strokeDasharray="2 4" />
      {obs.map((o, i) => (
        <circle key={`o${i}`} cx={X(o.x)} cy={o.y} r={3.5} fill="var(--accent)" />
      ))}
      {held.map((o, i) => (
        <circle
          key={`h${i}`}
          cx={X(o.x)}
          cy={o.y}
          r={3.5}
          fill="var(--background)"
          stroke="var(--accent)"
          strokeWidth={1.4}
        />
      ))}
    </g>
  );
}

const ART: Record<Art, () => React.JSX.Element> = {
  networks: Networks,
  contagion: Contagion,
  surveillance: Surveillance,
  forecasting: Forecasting,
};

export default function ResearchArt({ art, className }: { art: Art; className?: string }) {
  const Draw = ART[art];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <Draw />
    </svg>
  );
}
