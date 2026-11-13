import { domains, techs } from "@/data/skills";

const S = 220, C = S / 2, R = 78;
const angle = (i: number, n: number) => -Math.PI / 2 + (i / n) * Math.PI * 2;
const pt = (i: number, n: number, r: number) => [C + Math.cos(angle(i, n)) * r, C + Math.sin(angle(i, n)) * r] as const;

/** Stack breadth: how many technologies sit in each domain. It is a count, not a self-rated skill level. */
export function SkillsRadar() {
  const counts = domains.map((d) => techs.filter((t) => t.domain === d.id).length);
  const max = Math.max(...counts);
  const n = domains.length;
  const poly = counts.map((c, i) => pt(i, n, (c / max) * R).join(",")).join(" ");
  const summary = domains.map((d, i) => `${d.label}: ${counts[i]}`).join(", ");

  return (
    <figure className="w-full max-w-[17rem]">
      <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`Stack breadth by domain. ${summary}.`} className="w-full overflow-visible">
        {[0.33, 0.66, 1].map((k) => (
          <polygon key={k} points={domains.map((_, i) => pt(i, n, R * k).join(",")).join(" ")} fill="none" stroke="var(--line)" strokeWidth="1" />
        ))}
        {domains.map((_, i) => <line key={i} x1={C} y1={C} x2={pt(i, n, R)[0]} y2={pt(i, n, R)[1]} stroke="var(--line)" strokeWidth="1" />)}
        <polygon points={poly} fill="var(--signal)" fillOpacity="0.16" stroke="var(--signal)" strokeWidth="1.5" strokeLinejoin="round" />
        {domains.map((d, i) => {
          const [x, y] = pt(i, n, (counts[i] / max) * R);
          const [lx, ly] = pt(i, n, R + 18);
          return (
            <g key={d.id}>
              <circle cx={x} cy={y} r="3" fill={d.color} />
              <text x={lx} y={ly} textAnchor={Math.abs(lx - C) < 6 ? "middle" : lx > C ? "start" : "end"} dominantBaseline="middle"
                className="fill-[var(--fg-dim)]" style={{ font: "9px var(--font-mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {d.label.split(" ")[0]}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="t-label mt-3">Stack breadth · technologies per domain</figcaption>
    </figure>
  );
}
