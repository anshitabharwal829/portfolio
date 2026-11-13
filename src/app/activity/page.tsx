import type { Metadata } from "next";
import { ArrowUpRight, Star } from "lucide-react";
import { profile } from "@/data/profile";
import { getHeatmap, getRepos, getUser } from "@/lib/github";
import { SectionLabel } from "@/components/ui/section-label";
import { CommitHeatmap } from "@/components/activity/heatmap";

export const metadata: Metadata = {
  title: "Activity",
  description: "Live GitHub activity: commit heatmap and recently updated repositories.",
  alternates: { canonical: "/activity" },
};
export const revalidate = 3600;

/** Consecutive days with at least one commit, ending today (or yesterday, so a quiet morning doesn't zero it). */
function currentStreak(weeks: { date: string; count: number }[][]) {
  const days = weeks.flat();
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  let n = 0;
  while (i >= 0 && days[i].count > 0) { n++; i--; }
  return n;
}

const fmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function ActivityPage() {
  const user = profile.githubUser;
  const [info, repos] = await Promise.all([getUser(user), getRepos(user)]);
  const heat = await getHeatmap(user, repos);

  return (
    <main id="main" className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <SectionLabel index="∞">Activity</SectionLabel>
      <h1 className="t-title mt-8 max-w-[18ch]">Live from GitHub.</h1>
      <p className="mt-6 max-w-xl text-dim">Fetched from the public GitHub API and refreshed hourly. Only public repositories are counted.</p>

      {!repos.length ? (
        <p className="mt-16 rounded-sm border border-line p-6 text-dim">
          GitHub data is unavailable right now (rate limit or network). See the profile directly:{" "}
          <a className="text-fg underline" href={profile.links.github} target="_blank" rel="noopener noreferrer">github.com/{user}</a>.
        </p>
      ) : (
        <>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
            {[
              { k: "Public repos", v: info?.public_repos ?? repos.length },
              { k: "Current streak", v: heat ? `${currentStreak(heat.weeks)} ${currentStreak(heat.weeks) === 1 ? "day" : "days"}` : "—" },
              { k: "Commits (52 wks)", v: heat?.total ?? "—" },
              { k: "Last push", v: fmt.format(new Date(repos[0].pushed_at)) },
            ].map((s) => (
              <div key={s.k} className="bg-ink p-6"><dd className="t-title text-signal">{s.v}</dd><dt className="t-label mt-2">{s.k}</dt></div>
            ))}
          </dl>

          <section aria-label="Commit heatmap" className="mt-16">
            <h2 className="t-label mb-6">Commit heatmap</h2>
            {heat ? <CommitHeatmap data={heat} /> : <p className="text-dim">Commit history is temporarily unavailable.</p>}
          </section>

          <section aria-label="Recently updated repositories" className="mt-20">
            <h2 className="t-label mb-6">Recently updated</h2>
            <ul className="divide-y divide-line border-y border-line">
              {repos.slice(0, 10).map((r) => (
                <li key={r.name}>
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group grid gap-2 py-5 md:grid-cols-[1.2fr_2fr_auto] md:items-center md:gap-8">
                    <span className="flex items-center gap-2 font-medium tracking-tight transition-colors group-hover:text-signal">{r.name}<ArrowUpRight size={14} aria-hidden /></span>
                    <span className="text-sm text-dim">{r.description ?? "No description"}</span>
                    <span className="t-label flex items-center gap-4">
                      {r.language && <span>{r.language}</span>}
                      {r.stargazers_count > 0 && <span className="flex items-center gap-1"><Star size={11} aria-hidden />{r.stargazers_count}</span>}
                      <time dateTime={r.pushed_at}>{fmt.format(new Date(r.pushed_at))}</time>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
