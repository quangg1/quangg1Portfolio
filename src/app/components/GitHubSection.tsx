import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Github, Star, GitFork, ExternalLink, Users, FolderGit2, Code2 } from "lucide-react";

const USER = "quangg1";
const mono = { fontFamily: "'JetBrains Mono', monospace" } as const;
const display = { fontFamily: "'Rajdhani', sans-serif" } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
};

// Curated fallback (used offline or if GitHub rate-limits the browser).
const CURATED: { name: string; blurb: string; language: string; tag: string }[] = [
  { name: "AI_Research_Agent", blurb: "Kiln: LangGraph research pipeline that produces cited decision memos with human approval.", language: "Python", tag: "AI" },
  { name: "ASTRO_EDU", blurb: "Cosmo Learn: 3D solar system with an AI tutor, built with Next.js and Three.js.", language: "TypeScript", tag: "Full stack" },
  { name: "Puzzle_Game", blurb: "Browser puzzle game with skins and logic fixes driven by an audit.", language: "JavaScript", tag: "Game" },
  { name: "Fruit_Detection", blurb: "Computer-vision model that detects and classifies fruit in images.", language: "Python", tag: "ML" },
  { name: "Alzheimer_Predict_Machine_Learning_Project", blurb: "Machine-learning pipeline that predicts Alzheimer's risk from clinical data.", language: "Jupyter Notebook", tag: "ML" },
  { name: "chatbot_service", blurb: "Chatbot backend service in Python.", language: "Python", tag: "AI" },
  { name: "CRM_System", blurb: "Customer-relationship management app in TypeScript.", language: "TypeScript", tag: "Full stack" },
  { name: "Music_Player", blurb: "Desktop music player written in Python.", language: "Python", tag: "App" },
];

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Kotlin: "#A97BFF",
  HTML: "#e34c26",
  "Jupyter Notebook": "#DA5B0B",
};

function ago(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (d < 1) return "today";
  if (d < 31) return `${d}d ago`;
  if (d < 365) return `${Math.floor(d / 30)}mo ago`;
  return `${Math.floor(d / 365)}y ago`;
}

export default function GitHubSection() {
  const reduce = useReducedMotion();
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [profile, setProfile] = useState<{ public_repos: number; followers: number } | null>(null);
  const [graphOk, setGraphOk] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const [p, r] = await Promise.all([
          fetch(`https://api.github.com/users/${USER}`, { signal: ctrl.signal }),
          fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }),
        ]);
        if (p.ok) setProfile(await p.json());
        if (r.ok) setRepos(await r.json());
      } catch {
        /* keep fallback */
      }
    })();
    return () => ctrl.abort();
  }, []);

  const own = useMemo(() => (repos ?? []).filter((r) => !r.fork), [repos]);

  const langs = useMemo(() => {
    const m = new Map<string, number>();
    own.forEach((r) => r.language && m.set(r.language, (m.get(r.language) ?? 0) + 1));
    const total = [...m.values()].reduce((a, b) => a + b, 0);
    return [...m.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, n]) => ({ name, n, pct: total ? (n / total) * 100 : 0 }));
  }, [own]);

  const cards = useMemo(() => {
    return CURATED.map((c) => {
      const live = own.find((r) => r.name === c.name);
      return {
        ...c,
        url: live?.html_url ?? `https://github.com/${USER}/${c.name}`,
        stars: live?.stargazers_count ?? 0,
        forks: live?.forks_count ?? 0,
        pushed: live ? ago(live.pushed_at) : null,
        language: live?.language ?? c.language,
      };
    });
  }, [own]);

  const stats = [
    { icon: <FolderGit2 size={16} />, value: profile?.public_repos ?? 45, label: "Public repos" },
    { icon: <Users size={16} />, value: profile?.followers ?? 9, label: "Followers" },
    { icon: <Code2 size={16} />, value: langs.length || 6, label: "Languages" },
    { icon: <Github size={16} />, value: "2021", label: "On GitHub since" },
  ];

  return (
    <section id="github" className="py-24 border-t border-border scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-16">
          <span className="text-xs font-mono text-primary tracking-widest uppercase" style={mono}>
            05 / GitHub
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <h2 className="text-4xl md:text-5xl font-black leading-none" style={display}>
            CODE <span className="text-primary">IN THE OPEN</span>
          </h2>
          <a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase"
            style={mono}
          >
            github.com/{USER} <ExternalLink size={12} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px border border-border/50 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="bg-card/50 p-5 text-center">
              <div className="flex justify-center text-primary mb-2">{s.icon}</div>
              <div className="text-3xl font-black text-foreground" style={display}>
                {s.value}
              </div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground" style={mono}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {langs.length > 0 && (
          <div className="mb-10">
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3" style={mono}>
              Languages across my repos
            </p>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
              {langs.map((l) => (
                <motion.div
                  key={l.name}
                  title={`${l.name} ${l.pct.toFixed(0)}%`}
                  style={{ background: LANG_COLORS[l.name] ?? "#888" }}
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: easeOut }}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3">
              {langs.map((l) => (
                <span key={l.name} className="flex items-center gap-2 text-xs font-mono text-muted-foreground" style={mono}>
                  <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[l.name] ?? "#888" }} />
                  {l.name} · {l.pct.toFixed(0)}%
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {cards.map((c, i) => (
            <motion.a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-border bg-card p-5 hover:border-primary/50 transition-colors"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.45, ease: easeOut }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono tracking-widest uppercase text-primary border border-primary/30 px-1.5 py-0.5" style={mono}>
                  {c.tag}
                </span>
                <ExternalLink size={13} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold text-foreground break-words mb-2" style={{ ...display, fontSize: "1.15rem" }}>
                {c.name.replace(/_/g, " ")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{c.blurb}</p>
              <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground" style={mono}>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[c.language] ?? "#888" }} />
                  {c.language}
                </span>
                {c.stars > 0 && (
                  <span className="flex items-center gap-1">
                    <Star size={11} /> {c.stars}
                  </span>
                )}
                {c.forks > 0 && (
                  <span className="flex items-center gap-1">
                    <GitFork size={11} /> {c.forks}
                  </span>
                )}
                {c.pushed && <span className="ml-auto">{c.pushed}</span>}
              </div>
            </motion.a>
          ))}
        </div>

        {graphOk && (
          <div className="border border-border bg-card/40 p-5 overflow-x-auto">
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3" style={mono}>
              Contribution graph
            </p>
            <img
              src={`https://ghchart.rshah.org/dc2626/${USER}`}
              alt="GitHub contribution graph for quangg1"
              className="min-w-[640px] w-full"
              loading="lazy"
              onError={() => setGraphOk(false)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
