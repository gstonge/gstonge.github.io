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
          fill={deg[i] > 4 ? "var(--accent)" : "var(--background)"}
          stroke="var(--accent)"
          strokeWidth={1.5}
        />
      ))}
    </>
  );
}

function Contagion() {
  const r = rng(11);
  const groups = [
    { x: 105, y: 110, rx: 70, ry: 52, n: 7, inf: 0.85 },
    { x: 250, y: 95, rx: 58, ry: 44, n: 5, inf: 0.5 },
    { x: 300, y: 200, rx: 66, ry: 50, n: 6, inf: 0.15 },
    { x: 160, y: 210, rx: 52, ry: 40, n: 4, inf: 0.6 },
    { x: 195, y: 150, rx: 34, ry: 28, n: 3, inf: 0.7 },
  ];
  return (
    <>
      {groups.map((g, k) => (
        <ellipse
          key={k}
          cx={g.x}
          cy={g.y}
          rx={g.rx}
          ry={g.ry}
          fill="var(--accent)"
          fillOpacity={0.06 + g.inf * 0.12}
          stroke="var(--accent)"
          strokeOpacity={0.4}
          strokeDasharray="4 4"
        />
      ))}
      {groups.flatMap((g, k) =>
        Array.from({ length: g.n }, (_, i) => {
          const t = (i / g.n) * Math.PI * 2 + r();
          const s = 0.35 + r() * 0.45;
          const infected = r() < g.inf;
          return (
            <circle
              key={`${k}-${i}`}
              cx={g.x + Math.cos(t) * g.rx * s}
              cy={g.y + Math.sin(t) * g.ry * s}
              r={6}
              fill={infected ? "var(--accent)" : "var(--background)"}
              stroke="var(--accent)"
              strokeWidth={1.5}
            />
          );
        }),
      )}
    </>
  );
}

function Surveillance() {
  const r = rng(3);
  // dotted "globe"
  const dots: { x: number; y: number }[] = [];
  for (let y = 40; y <= 260; y += 12)
    for (let x = 60; x <= 340; x += 12) {
      const dx = (x - 200) / 140;
      const dy = (y - 150) / 110;
      if (dx * dx + dy * dy < 1 && r() < 0.55) dots.push({ x, y });
    }
  const hubs = [
    { x: 110, y: 110, s: true },
    { x: 180, y: 85 },
    { x: 265, y: 105, s: true },
    { x: 300, y: 175 },
    { x: 215, y: 205, s: true },
    { x: 130, y: 190 },
  ];
  const routes: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2], [1, 4], [2, 4], [0, 4],
  ];
  return (
    <>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={1.6} fill="var(--accent)" fillOpacity={0.22} />
      ))}
      {routes.map(([i, j]) => {
        const a = hubs[i];
        const b = hubs[j];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - Math.hypot(a.x - b.x, a.y - b.y) * 0.25;
        return (
          <path
            key={`${i}-${j}`}
            d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={0.5}
            strokeWidth={1.3}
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
            fill={h.s ? "var(--accent)" : "var(--background)"}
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
  const now = 250;
  const curve = (x: number) => 230 - 140 * Math.exp(-(((x - 255) / 75) ** 2));
  const obs = Array.from({ length: 16 }, (_, i) => {
    const x = 40 + i * 13.5;
    return { x, y: curve(x) + (r() - 0.5) * 14 };
  });
  const fut = Array.from({ length: 9 }, (_, i) => now + i * 15);
  const band = (w: number) =>
    [
      ...fut.map((x, i) => `${x},${curve(x) - w * i}`),
      ...fut.reverse().map((x, i) => `${x},${curve(x) + w * (fut.length - 1 - i)}`),
    ].join(" ");
  fut.reverse();
  return (
    <>
      <line x1={30} y1={250} x2={375} y2={250} stroke="var(--accent)" strokeOpacity={0.3} />
      <polygon points={band(9)} fill="var(--accent)" fillOpacity={0.12} />
      <polygon points={band(4.5)} fill="var(--accent)" fillOpacity={0.2} />
      <polyline
        points={fut.map((x) => `${x},${curve(x)}`).join(" ")}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2}
        strokeDasharray="5 4"
      />
      <line x1={now} y1={40} x2={now} y2={250} stroke="var(--accent)" strokeOpacity={0.45} strokeDasharray="2 4" />
      {obs.map((o, i) => (
        <circle key={i} cx={o.x} cy={o.y} r={3.5} fill="var(--accent)" />
      ))}
    </>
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
