import { motion, useReducedMotion } from "motion/react";
import { Bot, Workflow, Gauge, ShieldCheck, Briefcase, MapPin } from "lucide-react";

const START = new Date("2026-09-10T00:00:00+07:00");
const mono = { fontFamily: "'JetBrains Mono', monospace" } as const;
const display = { fontFamily: "'Rajdhani', sans-serif" } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

// Edit these lines to match your real day-to-day work at FPT.
const FOCUS = [
  {
    icon: <Bot size={18} />,
    title: "LLM agents",
    text: "Designing tool-using agents with clear budgets, hand-offs and human approval points.",
  },
  {
    icon: <Workflow size={18} />,
    title: "Agentic workflows",
    text: "Turning repetitive team work (docs, reviews, meetings) into repeatable AI-assisted flows.",
  },
  {
    icon: <Gauge size={18} />,
    title: "Quality & evaluation",
    text: "Measuring outputs against a baseline before trusting them, so 'it looks fine' is not the test.",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "Safe by default",
    text: "Least-privilege tools, read-only context first, and a human in the loop for anything irreversible.",
  },
];

const TAGS = ["Python", "TypeScript", "LangGraph", "MCP", "RAG", "FastAPI", "Docker", "Playwright"];

function tenure() {
  const now = new Date();
  const days = Math.max(0, Math.floor((now.getTime() - START.getTime()) / 86400000));
  const months = Math.floor(days / 30.44);
  const rest = Math.round(days - months * 30.44);
  return { days, label: months > 0 ? `${months} mo ${rest} d` : `${days} days` };
}

export default function NowSection({ onContact }: { onContact: () => void }) {
  const reduce = useReducedMotion();
  const t = tenure();

  return (
    <section id="now" className="relative py-24 border-t border-border scroll-mt-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_85%_0%,rgba(220,38,38,0.14),transparent_55%)]" />
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs font-mono text-primary tracking-widest uppercase" style={mono}>
            Now
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <motion.div
          className="grid lg:grid-cols-5 gap-8"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: easeOut }}
        >
          <div className="lg:col-span-2 border border-primary/30 bg-card p-8 relative">
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-primary" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-primary" />

            <div className="flex items-center gap-2 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[11px] font-mono tracking-widest uppercase text-green-400" style={mono}>
                Current role
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-none mb-2" style={display}>
              AI ENGINEER
            </h2>
            <p className="text-2xl font-bold text-primary mb-6" style={display}>
              FPT
            </p>

            <div className="space-y-2 text-sm font-mono text-muted-foreground mb-8" style={mono}>
              <div className="flex items-center gap-2">
                <Briefcase size={13} className="text-primary" />
                <span>Full-time · since 10 Sep 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-primary" />
                <span>Ho Chi Minh City</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px border border-border/60 mb-8">
              <div className="bg-background/60 p-4 text-center">
                <div className="text-2xl font-black text-primary" style={display}>
                  {t.label}
                </div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground" style={mono}>
                  On the job
                </div>
              </div>
              <div className="bg-background/60 p-4 text-center">
                <div className="text-2xl font-black text-primary" style={display}>
                  Agents
                </div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground" style={mono}>
                  Main focus
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onContact}
              className="btn-shine w-full bg-primary text-primary-foreground py-3 text-xs font-mono font-semibold tracking-widest uppercase hover:bg-accent transition-colors"
              style={mono}
            >
              Talk AI with me
            </button>
          </div>

          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-2xl md:text-3xl font-black mb-3" style={display}>
              FROM INTERN PROJECTS <span className="text-primary">TO PRODUCTION AI</span>
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-8">
              After graduating in Nov 2026 I moved from building AI side projects to building AI
              systems other people depend on every day. The work sits between research and
              engineering: pick a model, give it the right tools and context, then prove it works.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {FOCUS.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="border border-border bg-card/50 p-5"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.45, ease: easeOut }}
                  whileHover={{ y: -4, borderColor: "rgba(220,38,38,0.4)" }}
                >
                  <div className="flex items-center gap-2 text-primary mb-2">
                    {f.icon}
                    <span className="font-bold text-foreground" style={{ ...display, fontSize: "1.1rem" }}>
                      {f.title}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-primary/80 border border-primary/25 px-2.5 py-1 rounded-sm"
                  style={mono}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
