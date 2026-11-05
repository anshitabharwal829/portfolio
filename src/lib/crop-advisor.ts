import { crops, fields, type Conditions } from "@/data/crops";

export interface Recommendation { name: string; share: number; profile: Conditions }
export interface Hint { tone: "add" | "reduce" | "note"; text: string }

const span = (k: keyof Conditions) => { const f = fields.find((x) => x.key === k)!; return f.max - f.min; };
// Soil nutrients and climate separate crops most; pH and humidity are narrower, so they weigh a bit less.
const weight: Conditions = { n: 1.2, p: 1.2, k: 1.2, temp: 1, humidity: 0.9, ph: 0.8, rain: 1 };

/** Nearest-profile scorer: weighted distance to each crop's reference profile, softmaxed into a relative share. */
export function scoreCrops(c: Conditions): Recommendation[] {
  const keys = fields.map((f) => f.key);
  const dist = crops.map((crop) => Math.sqrt(keys.reduce((s, k) => s + weight[k] * ((c[k] - crop[k]) / span(k)) ** 2, 0)));
  const tau = 0.07;
  const best = Math.min(...dist);
  const exps = dist.map((d) => Math.exp(-(d * d - best * best) / tau));
  const sum = exps.reduce((a, b) => a + b, 0);
  return crops
    .map((crop, i) => ({ name: crop.name, share: exps[i] / sum, profile: crop }))
    .sort((a, b) => b.share - a.share)
    .slice(0, 3);
}

/** General-purpose hints comparing the entered N-P-K and pH with the top crop's reference profile. */
export function hintsFor(c: Conditions, target: Conditions): Hint[] {
  const out: Hint[] = [];
  const nutrients = [
    { k: "n" as const, label: "Nitrogen", add: "a nitrogen source such as urea" },
    { k: "p" as const, label: "Phosphorus", add: "a phosphorus source such as DAP or SSP" },
    { k: "k" as const, label: "Potassium", add: "a potash source such as MOP" },
  ];
  for (const { k, label, add } of nutrients) {
    const gap = (target[k] - c[k]) / span(k);
    if (gap > 0.12) out.push({ tone: "add", text: `${label} is low for this crop. Consider ${add}.` });
    else if (gap < -0.12) out.push({ tone: "reduce", text: `${label} is already high for this crop. Hold back on extra ${label.toLowerCase()}.` });
  }
  if (c.ph < 5.5) out.push({ tone: "note", text: "Soil is quite acidic. Liming can raise pH." });
  else if (c.ph > 7.8) out.push({ tone: "note", text: "Soil is alkaline. Gypsum or sulphur can lower pH." });
  if (!out.length) out.push({ tone: "note", text: "Nutrient levels are close to this crop's reference profile." });
  return out;
}
