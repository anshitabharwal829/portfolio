/**
 * GitHub data for the Activity page. Runs on the server only, cached for an hour (ISR).
 * Unauthenticated calls allow 60 requests/hour per IP; set GITHUB_TOKEN to raise that.
 * Every helper returns null / [] on failure so pages degrade instead of crashing.
 */
const API = "https://api.github.com";

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export interface Repo {
  name: string; html_url: string; description: string | null; language: string | null;
  stargazers_count: number; pushed_at: string; fork: boolean;
}
export interface GhUser { public_repos: number; followers: number; html_url: string }

export const getUser = (user: string) => gh<GhUser>(`/users/${user}`);

export async function getRepos(user: string): Promise<Repo[]> {
  const repos = await gh<Repo[]>(`/users/${user}/repos?per_page=100&sort=pushed`);
  return (repos ?? []).filter((r) => !r.fork).sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at));
}

export interface Heatmap { weeks: { date: string; count: number }[][]; total: number; repos: number }

/** Commits by `user` over the last 52 weeks across their most recently pushed repos. */
export async function getHeatmap(user: string, repos: Repo[], maxRepos = 8): Promise<Heatmap | null> {
  if (!repos.length) return null;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 52 * 7 - start.getUTCDay()); // align to a Sunday
  const since = start.toISOString();

  const picked = repos.slice(0, maxRepos);
  const results = await Promise.all(
    picked.map((r) => gh<{ commit: { author: { date: string } } }[]>(`/repos/${user}/${r.name}/commits?author=${user}&since=${since}&per_page=100`)),
  );
  if (results.every((r) => r === null)) return null;

  const counts = new Map<string, number>();
  let total = 0;
  for (const list of results) for (const c of list ?? []) {
    const day = c.commit.author.date.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
    total++;
  }

  const weeks: Heatmap["weeks"] = [];
  const cursor = new Date(start);
  while (cursor <= today) {
    const week: Heatmap["weeks"][number] = [];
    for (let d = 0; d < 7 && cursor <= today; d++) {
      const key = cursor.toISOString().slice(0, 10);
      week.push({ date: key, count: counts.get(key) ?? 0 });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    weeks.push(week);
  }
  return { weeks, total, repos: picked.length };
}
