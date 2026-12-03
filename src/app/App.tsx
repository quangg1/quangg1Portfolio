import { useState, useEffect, useRef, lazy, Suspense } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "motion/react";
import { SmoothScroll, scrollToId } from "./components/SmoothScroll";

const HeroScene = lazy(() => import("./components/HeroScene"));
import NowSection from "./components/NowSection";
import GitHubSection from "./components/GitHubSection";
import ScrollProgress from "./components/ScrollProgress";
import {
  Github,
  ExternalLink,
  Mail,
  Linkedin,
  ChevronDown,
  Terminal,
  Code2,
  Database,
  Globe,
  Cpu,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Calendar,
  Zap,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Compass,
  Wrench,
  Heart,
  Play,
  Users,
  Coffee,
  Ear,
  MessageCircle,
  Clock,
  Smile,
  Music,
  Handshake,
  Gamepad2,
  Dumbbell,
  FileDown,
  Volume2,
  VolumeX,
  Maximize2,
  Bot,
} from "lucide-react";

const imgAbout = (
  Object.values(
    import.meta.glob("../assets/about.{png,jpg,jpeg,webp,gif}", {
      eager: true,
      import: "default",
    }),
  )[0] as string
);
const imgMeandCat = (
  Object.values(
    import.meta.glob("../assets/meandcat.{png,jpg,jpeg,webp,gif}", {
      eager: true,
      import: "default",
    }),
  )[0] as string
);

const VERON_PHOTOS = Object.entries(
  import.meta.glob("../assets/veron/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src as string);

const INTRO_VIDEO = (
  Object.values(
    import.meta.glob("../assets/intro.{mp4,webm,mov}", {
      eager: true,
      import: "default",
    }),
  )[0] as string | undefined
);

const NAV_ITEMS = [
  "About",
  "Human",
  "Skills",
  "Projects",
  "GitHub",
  "Experience",
  "Education",
];

const PERSONALITY = [
  {
    title: "Calm under mess",
    icon: <Smile size={16} />,
    text: "When a Monday arrives with three surprises, I don't vanish. I sort the pile, ask what's actually urgent, and start there.",
  },
  {
    title: "Team-first, not spotlight-first",
    icon: <Users size={16} />,
    text: "I like owning my slice — and I like making sure the person next to me isn't stuck alone. Credit shared tastes better than credit stolen.",
  },
  {
    title: "Feedback is fuel",
    icon: <Ear size={16} />,
    text: "I'd rather hear 'this is confusing' early than learn it from a silent Slack thread. Tell me once; I'll fix it twice if I have to.",
  },
];

const INTERESTS = [
  {
    title: "Cà phê & people-watching",
    icon: <Coffee size={16} />,
    text: "Half my best ideas start with iced coffee and zero pressure to 'network'. Sometimes the brainstorm is just talking.",
  },
  {
    title: "Music while shipping",
    icon: <Music size={16} />,
    text: "Headphones on for deep work. Off when a teammate needs me. Playlist is chaos; focus is not.",
  },
  {
    title: "Sports to reset",
    icon: <Dumbbell size={16} />,
    text: "A run, a match, anything that makes me sweat the day out. Body tired, brain clearer — then back to the keyboard.",
  },
  {
    title: "Games & good chaos",
    icon: <Gamepad2 size={16} />,
    text: "Co-op with friends, solo nights when I need a win. Games taught me patience, strategy, and how to lose without tilting (mostly).",
  },
];

const LIFE_SKILLS = [
  {
    title: "Communication",
    icon: <MessageCircle size={16} />,
    text: "I write updates like a human: what changed, what's blocked, what I need. No mystery novel in the standup.",
  },
  {
    title: "Listening before solving",
    icon: <Ear size={16} />,
    text: "In meetings I try to understand the real ask before I open an editor. Half of 'bugs' are just misaligned expectations.",
  },
  {
    title: "Time & priorities",
    icon: <Clock size={16} />,
    text: "I won't pretend everything is P0. I cut scope when needed, ship a useful first cut, then polish.",
  },
  {
    title: "Office adaptation",
    icon: <Handshake size={16} />,
    text: "Internship taught me the social API: ask early, document decisions, respect other people's focus time, bring snacks if you break the build.",
  },
];
const SKILLS = [
  {
    category: "Languages",
    icon: <Code2 size={16} />,
    items: ["Python", "TypeScript / JavaScript", "SQL"],
  },
  {
    category: "Backend",
    icon: <Database size={16} />,
    items: [
      "NestJS / FastAPI",
      "Node.js / Express",
      "PostgreSQL / Prisma",
      "MongoDB / Redis",
    ],
  },
  {
    category: "Frontend",
    icon: <Globe size={16} />,
    items: ["React / Next.js", "Three.js", "Tailwind CSS"],
  },
  {
    category: "AI",
    icon: <Cpu size={16} />,
    items: ["LangGraph + RAG", "Gemini / OpenAI", "n8n workflows"],
  },
  {
    category: "AI Engineering",
    icon: <Bot size={16} />,
    items: [
      "LLM agents & tool use",
      "MCP servers & integrations",
      "Prompt / context engineering",
      "Evaluation & guardrails",
    ],
  },
  {
    category: "DevOps",
    icon: <Zap size={16} />,
    items: ["Docker", "GitHub Actions / CI/CD", "Playwright / Vitest", "pytest"],
  },
];

const ABOUT_TRAITS = [
  {
    title: "Asks too many questions",
    icon: <Compass size={16} />,
    text: "If I nod along without getting it, it bothers me later. I'd rather look a bit slow now than ship something I can't explain.",
  },
  {
    title: "Learns with my hands",
    icon: <Wrench size={16} />,
    text: "Tutorials are nice. A thing that's actually running is nicer. Break it, fix it, repeat — that's studying, not a slogan.",
  },
  {
    title: "Useful beats fancy",
    icon: <Heart size={16} />,
    text: "A pretty demo is fun. A tool someone opens every morning? That's the high score.",
  },
];

const PROJECT_MEDIA = {
  "ai-research-agent": {
    images: Object.entries(
      import.meta.glob("../assets/projects/ai-research-agent/*.{png,jpg,jpeg,webp,gif}", {
        eager: true,
        import: "default",
      }),
    )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, src]) => src as string),
    video: (
      Object.values(
        import.meta.glob("../assets/projects/ai-research-agent/*.{mp4,webm,mov}", {
          eager: true,
          import: "default",
        }),
      )[0] as string | undefined
    ),
  },
  "cosmo-learn": {
    images: Object.entries(
      import.meta.glob("../assets/projects/cosmo-learn/*.{png,jpg,jpeg,webp,gif}", {
        eager: true,
        import: "default",
      }),
    )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, src]) => src as string),
    video: (
      Object.values(
        import.meta.glob("../assets/projects/cosmo-learn/*.{mp4,webm,mov}", {
          eager: true,
          import: "default",
        }),
      )[0] as string | undefined
    ),
  },
} as const;

const PROJECTS = [
  {
    id: "ai-research-agent" as const,
    title: "AI Research Agent",
    description:
      "Kiln turns hard LLM-systems questions into cited decision memos. LangGraph research pipeline with tool budgets, coverage gates, contradiction checks, and human approval — Web (React) to NestJS/BullMQ to a Python agent, with Postgres, Redis, and Qdrant under the hood.",
    tech: [
      "LangGraph",
      "FastAPI",
      "NestJS",
      "React",
      "PostgreSQL",
      "Redis",
      "Qdrant",
      "Docker",
    ],
    category: "AI · Full Stack",
    highlight: "Evidence-backed memos",
    live: "", // Paste the deployed website URL here, if available.
    youtube: "", // Kiln uses image slides only.
    repo: "https://github.com/quangg1/AI_Research_Agent",
    memoPdf: `${import.meta.env.BASE_URL}kiln-sample-memo.pdf`,
  },
  {
    id: "cosmo-learn" as const,
    title: "Cosmo Learn",
    description:
      "I wanted space to feel less like a textbook and more like a place you can poke. A 3D solar system you can fly through, plus a tutor that answers when you get lost among the planets — orbits with real math, lessons that stick.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Three.js",
      "LangGraph",
    ],
    category: "Full Stack · AI",
    highlight: "Planets that behave",
    live: "https://cosmo-learn-fr.onrender.com/",
    youtube: "", // Paste the Cosmo Learn YouTube URL here.
    repo: "https://github.com/quangg1/ASTRO_EDU",
    memoPdf: "",
  },
];
const EXPERIENCE = [
  {
    role: "AI Engineer",
    company: "FPT",
    period: "Sep 2026 — Present",
    location: "Ho Chi Minh City",
    description:
      "Full-time since 10 Sep 2026. Building LLM agents and AI-assisted workflows for engineering and business teams: choosing the model, wiring the tools and context, and measuring results against a baseline before anyone relies on them. Human approval stays in the loop for anything irreversible.",
    tags: ["LLM agents", "MCP", "RAG", "LangGraph", "Python", "TypeScript"],
  },
  {
    role: "AI Engineer Intern",
    company: "Veron Group Company",
    period: "Jul 2025 — Jan 2026",
    location: "Ho Chi Minh City",
    description:
      "Six months of making internal work less painful. Teachers used to wrestle with documents; I wired an automation so the boring part happens by itself, then built a lesson planner they could actually open on a Monday. Not a science-fair demo — people used it.",
    tags: ["n8n", "RAG", "OpenAI", "Gemini","LangGraph"],
  },
];
const EDUCATION = {
  degree: "Bachelor of Information Technology",
  major: "Software Engineering",
  school: "University of Technology and Engineering",
  period: "Aug 2022 — Nov 2026 · Graduated",
  gpa: "3.0",
};
const CERTS = [
  { name: "TOEIC 890 / 990", meta: "IIG Vietnam · 2026" },
  {
    name: "Machine Learning Specialization",
    meta: "Coursera · 2024",
  },
];
const STATS = [
  { value: "890", label: "TOEIC score" },
  { value: "45", label: "Public repos" },
  { value: "2", label: "Roles: intern to AI Engineer" },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{ duration: 0.65, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || target === null) return;
    const start = performance.now();
    const dur = 1100;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  if (target === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {inView ? n : 0}
      {suffix}
    </span>
  );
}

function IntroSplash({
  onDone,
}: {
  onDone: () => void;
}) {
  const reduce = useReducedMotion();
  const frames = [imgAbout, ...VERON_PHOTOS].filter(Boolean).slice(0, 5);
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (INTRO_VIDEO || reduce || frames.length === 0) return;
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % frames.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, [frames.length, reduce]);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), reduce ? 200 : 2200);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-6 md:w-9 film-perf opacity-80" />
      <div className="absolute right-0 top-0 bottom-0 w-6 md:w-9 film-perf opacity-80" />
      <div className="film-grain pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px)",
        }}
      />

      <button
        type="button"
        onClick={onDone}
        className="absolute top-6 right-6 z-10 text-[10px] font-mono tracking-widest uppercase text-white/50 hover:text-primary"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Skip →
      </button>

      <div className="relative w-[min(92vw,820px)] px-8">
        <div className="flex items-center justify-between mb-3 font-mono text-[10px] tracking-widest uppercase text-primary">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Rec
          </span>
          <span className="text-white/40">intro · quang.dev</span>
        </div>

        <div className="relative aspect-[16/9] bg-zinc-950 border border-white/10 overflow-hidden">
          <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-primary z-10" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-primary z-10" />

          {INTRO_VIDEO ? (
            <>
              <video
                ref={videoRef}
                src={INTRO_VIDEO}
                autoPlay
                muted={muted}
                playsInline
                className="w-full h-full object-contain"
                onEnded={() => setReady(true)}
              />
              <button
                type="button"
                onClick={() => {
                  const v = videoRef.current;
                  if (v) {
                    v.muted = !v.muted;
                    if (!v.muted) v.play().catch(() => {});
                    setMuted(v.muted);
                  }
                }}
                className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/15 px-2.5 py-1.5 text-white/90 hover:border-primary/60 hover:text-primary transition-colors"
                aria-label={muted ? "Unmute" : "Mute"}
              >
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            </>
          ) : (
            <AnimatePresence mode="wait">
              <motion.img
                key={frames[frame]}
                src={frames[frame]}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: easeOut }}
              />
            </AnimatePresence>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6">
            <p
              className="text-[10px] font-mono tracking-[0.3em] uppercase text-primary mb-2"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              A short hello
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-white leading-none"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              NGUYỄN MINH
              <span className="text-primary"> PHÚ QUANG</span>
            </h2>
            <p className="mt-2 text-sm text-white/70 max-w-md">
              Real photos. Real intern chaos. No stock humans.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex-1 h-px bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: ready ? "100%" : "70%" }}
              transition={{ duration: ready ? 0.3 : 2.2, ease: "linear" }}
            />
          </div>
          <motion.button
            type="button"
            onClick={onDone}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: ready ? 1 : 0.35, y: 0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-shine flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-xs font-mono font-semibold tracking-widest uppercase"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <Play size={12} fill="currentColor" /> Enter
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function useTypingEffect(
  words: string[],
  speed = 80,
  pause = 2000,
) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(
        () => setCharIdx((c) => c + 1),
        speed,
      );
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(
        () => setCharIdx((c) => c - 1),
        speed / 2,
      );
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

function getYouTubeEmbedUrl(url: string) {
  const value = url.trim();
  if (!value) return "";
  const match = value.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match
    ? `https://www.youtube.com/embed/${match[1]}?rel=0&modestbranding=1`
    : "";
}

function ProjectSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const go = (next: number) => {
    setDirection(
      next > currentIndex ||
        (currentIndex === PROJECTS.length - 1 && next === 0)
        ? 1
        : -1,
    );
    setCurrentIndex(next);
    setMediaIndex(0);
  };

  const handleNext = () =>
    go((currentIndex + 1) % PROJECTS.length);
  const handlePrev = () =>
    go((currentIndex - 1 + PROJECTS.length) % PROJECTS.length);

  const project = PROJECTS[currentIndex];
  const media = PROJECT_MEDIA[project.id];
  const images = media.images;
  const video = media.video;
  const youtubeEmbed = getYouTubeEmbedUrl(project.youtube);
  const mediaSlides: Array<{
    type: "image" | "youtube" | "video";
    src: string;
  }> = images.map((src) => ({ type: "image", src }));

  // Cosmo's YouTube demo sits at the center of its ordered image chain.
  // Kiln stays image-only while its `youtube` value is empty.
  const videoSrc = youtubeEmbed || video;
  if (videoSrc) {
    mediaSlides.splice(Math.ceil(images.length / 2), 0, {
      type: youtubeEmbed ? "youtube" : "video",
      src: videoSrc,
    });
  }

  const slideCount = mediaSlides.length;
  const activeSlide = mediaSlides[mediaIndex];

  useEffect(() => {
    if (slideCount <= 1 || activeSlide?.type === "youtube" || zoomed) return;
    const id = window.setInterval(() => {
      setMediaIndex((i) => (i + 1) % slideCount);
    }, 4500);
    return () => window.clearInterval(id);
  }, [slideCount, currentIndex, activeSlide?.type, zoomed]);

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const liveUrl = project.live?.trim();
  const showLive = Boolean(liveUrl) && liveUrl !== project.repo;

  return (
    <div className="relative w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-stretch bg-card/40 border border-border rounded-lg p-6 md:p-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={project.title}
            custom={direction}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-mono text-primary border border-primary/30 px-2 py-1 rounded-sm">
                {project.category}
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                {project.highlight}
              </span>
            </div>
            <h3
              className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wide"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              {project.title}
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono text-foreground/80 bg-white/5 border border-white/10 px-3 py-1.5 rounded-sm"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shine flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 text-xs font-mono font-semibold hover:bg-accent transition-colors"
              >
                <Github size={14} /> View on GitHub
              </motion.a>
              {showLive && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-border px-4 py-2.5 text-xs font-mono text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <ExternalLink size={14} /> Live website
                </a>
              )}
              {project.memoPdf && (
                <a
                  href={project.memoPdf}
                  download
                  className="flex items-center gap-2 border border-border px-4 py-2.5 text-xs font-mono text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <FileDown size={14} />
                  Download sample memo (PDF)
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="w-full lg:w-1/2 relative aspect-[16/10] bg-zinc-950 border border-border rounded-md overflow-hidden group">
          <div className="absolute top-0 left-0 right-0 h-10 bg-zinc-900 border-b border-border flex items-center px-4 z-20 gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="mx-auto bg-black/50 border border-white/5 rounded-md px-4 py-1 text-[10px] font-mono text-muted-foreground w-1/2 text-center truncate">
              {showLive
                ? liveUrl!.replace(/^https?:\/\//, "")
                : project.title.toLowerCase().replace(/\s+/g, "-")}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${mediaIndex}-${activeSlide?.type ?? "placeholder"}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="absolute top-10 inset-x-0 bottom-0"
            >
              {activeSlide?.type === "youtube" ? (
                <iframe
                  src={activeSlide.src}
                  title={`${project.title} demo video`}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : activeSlide?.type === "video" ? (
                <video
                  key={activeSlide.src}
                  src={activeSlide.src}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : activeSlide?.type === "image" ? (
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="group/zoom relative h-full w-full cursor-zoom-in"
                  aria-label="Enlarge screenshot"
                >
                  <img
                    src={activeSlide.src}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/15 px-2.5 py-1.5 text-[10px] font-mono tracking-widest uppercase text-white/80 opacity-0 group-hover/zoom:opacity-100 transition-opacity">
                    <Maximize2 size={12} /> Enlarge
                  </span>
                </button>
              ) : (
                <div
                  className={`flex h-full flex-col justify-between p-8 ${
                    project.id === "ai-research-agent"
                      ? "bg-[radial-gradient(ellipse_at_20%_0%,_rgba(220,38,38,0.35),_transparent_55%),radial-gradient(ellipse_at_90%_80%,_rgba(255,51,51,0.12),_transparent_50%)]"
                      : "bg-[radial-gradient(ellipse_at_80%_10%,_rgba(59,130,246,0.28),_transparent_50%),radial-gradient(ellipse_at_10%_90%,_rgba(220,38,38,0.18),_transparent_55%)]"
                  }`}
                >
                  <div className="absolute inset-0 top-10 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
                  <p
                    className="relative text-xs font-mono text-primary tracking-widest uppercase"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {project.id === "ai-research-agent"
                      ? "Research · memo · HITL"
                      : "Orbit · tutor · explore"}
                  </p>
                  <div className="relative">
                    <p
                      className="text-4xl md:text-5xl font-black text-foreground leading-none mb-3"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {String(currentIndex + 1).padStart(2, "0")}
                    </p>
                    <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                      {project.highlight}. Demo media coming soon — screenshots
                      and a short live walkthrough will land here.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {slideCount > 1 && (
            <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-1.5">
              {Array.from({ length: slideCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMediaIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === mediaIndex ? "w-6 bg-primary" : "w-2 bg-white/30"
                  }`}
                  aria-label={`Media ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="p-3 border border-border rounded-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="p-3 border border-border rounded-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex gap-3">
          {PROJECTS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => go(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoomed && activeSlide?.type === "image" && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setZoomed(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-primary bg-card/50 p-2.5 rounded-full border border-border"
            >
              <X size={24} />
            </button>
            <motion.img
              src={activeSlide.src}
              alt={`${project.title} preview, enlarged`}
              className="max-w-full max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: easeOut }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InternshipGallery() {
  const images = VERON_PHOTOS;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(
    null,
  );
  const [hovered, setHovered] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const n = images.length;
  const mid = (n - 1) / 2;
  const fanStep = n <= 2 ? 16 : n <= 4 ? 11 : 7;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? i : (i - 1 + n) % n,
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? i : (i + 1) % n));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, n]);

  return (
    <div className="mt-16">
      <div className="mb-8 text-center">
        <h3
          className="text-xl md:text-2xl font-bold text-foreground flex items-center justify-center gap-2"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          <ImageIcon size={20} className="text-primary" />
          LIFE AT VERON
        </h3>
        <p className="text-sm text-muted-foreground mt-1 font-mono">
          Photos on the table — slightly chaotic, click one
        </p>
      </div>

      <div
        ref={wrapRef}
        className="relative mx-auto h-[380px] sm:h-[440px] md:h-[500px] max-w-5xl overflow-visible"
      >
        {images.map((src, i) => {
          const offset = i - mid;
          const angle = offset * fanStep;
          const lift = Math.abs(offset) * 14;
          const isHover = hovered === i && inView;
          const spread = reduce || inView;

          return (
            <motion.button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setLightboxIdx(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="absolute left-1/2 bottom-8 origin-bottom w-[140px] sm:w-[180px] md:w-[210px] bg-[#1a1a1a] p-2 pb-8 border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.55)] cursor-pointer"
              initial={false}
              animate={{
                x: spread
                  ? `calc(-50% + ${offset * 42}px)`
                  : "-50%",
                y: spread ? (isHover ? -56 : lift) : 28,
                rotate: spread ? (isHover ? 0 : angle) : offset * 1.5,
                scale: isHover ? 1.08 : spread ? 1 : 0.92,
                zIndex: isHover ? 40 : 10 + i,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
                delay: spread && !isHover ? Math.abs(offset) * 0.04 : 0,
              }}
            >
              <img
                src={src}
                alt={`Veron memory ${i + 1}`}
                className="w-full aspect-[4/5] object-cover"
                draggable={false}
              />
              <span
                className="absolute bottom-2 left-0 right-0 text-center text-[10px] tracking-widest uppercase text-muted-foreground"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Veron · {String(i + 1).padStart(2, "0")}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-primary bg-card/50 p-2.5 rounded-full border border-border"
            >
              <X size={24} />
            </button>
            <motion.div
              className="bg-[#1a1a1a] p-3 pb-10 border border-white/10 shadow-2xl max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              <img
                src={images[lightboxIdx]}
                alt={`Photo ${lightboxIdx + 1}`}
                className="w-full max-h-[75vh] object-contain"
              />
              <p
                className="mt-3 text-center text-xs font-mono tracking-widest uppercase text-muted-foreground"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Veron · {String(lightboxIdx + 1).padStart(2, "0")}{" "}
                / {String(n).padStart(2, "0")}
              </p>
            </motion.div>
            {n > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-4 md:left-10 p-3 rounded-full border border-border bg-card/80 hover:border-primary/50 hover:text-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + n) % n);
                  }}
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  className="absolute right-4 md:right-10 p-3 rounded-full border border-border bg-card/80 hover:border-primary/50 hover:text-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % n);
                  }}
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [spot, setSpot] = useState({ x: 42, y: 38 });
  const reduce = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem("quang-intro") !== "1";
  });

  const closeIntro = () => {
    sessionStorage.setItem("quang-intro", "1");
    setShowIntro(false);
  };

  useEffect(() => {
    document.body.style.overflow = showIntro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  const typed = useTypingEffect([
    "I build things, then I fix them",
    "Will debug for cà phê sữa đá",
    "AI Engineer @ FPT, building agents",
    "Backend by day, Google by night",
  ]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = [
        "about",
        "human",
        "skills",
        "now",
        "projects",
        "github",
        "experience",
        "education",
        "contact",
      ];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection("hero");
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    scrollToId(id);
    setNavOpen(false);
  };

  return (
    <SmoothScroll enabled={!showIntro}>
    <ScrollProgress />
    <div
      className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <AnimatePresence>
        {showIntro && <IntroSplash onDone={closeIntro} />}
      </AnimatePresence>
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.015]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px)",
          backgroundSize: "100% 3px",
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => scrollTo("hero")}
            className="font-mono text-sm font-bold text-primary tracking-widest hover:text-accent transition-colors"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {"<"}QUANG.DEV{"/>"}
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`relative text-xs font-mono tracking-widest uppercase transition-colors hover:text-primary pb-1 ${
                  activeSection === item.toLowerCase()
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-primary"
                    transition={{ duration: 0.28, ease: easeOut }}
                  />
                )}
              </button>
            ))}
            <motion.button
              onClick={() => scrollTo("contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shine bg-primary text-primary-foreground px-4 py-2 text-xs font-mono font-semibold tracking-widest uppercase hover:bg-accent transition-colors"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              Say hi
            </motion.button>
          </div>

          <button
            className="md:hidden text-muted-foreground hover:text-primary transition-colors"
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {navOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-card border-b border-border px-6 pb-6 pt-2 overflow-hidden"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="block w-full text-left py-3 text-sm font-mono text-muted-foreground hover:text-primary transition-colors border-b border-border/50 last:border-0"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="mt-4 w-full bg-primary text-primary-foreground py-3 text-xs font-mono font-semibold tracking-widest uppercase"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Say hi
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden scroll-mt-20"
        onMouseMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          setSpot({
            x: ((e.clientX - r.left) / r.width) * 100,
            y: ((e.clientY - r.top) / r.height) * 100,
          });
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(220,38,38,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {!reduce && (
          <Suspense fallback={null}>
            <HeroScene className="absolute inset-0 z-0 opacity-55 sm:opacity-70 lg:opacity-80 pointer-events-none [mask-image:radial-gradient(ellipse_at_70%_45%,black_20%,transparent_72%)]" />
          </Suspense>
        )}

        <div
          className="absolute w-[28rem] h-[28rem] rounded-full blur-3xl pointer-events-none transition-transform duration-300 z-[1]"
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(220,38,38,0.18), transparent 68%)",
          }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none z-[1]"
          style={{ animation: reduce ? undefined : "glow-drift 10s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none z-[1]"
          style={{ animation: reduce ? undefined : "glow-drift 14s ease-in-out infinite reverse" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              className="flex items-center gap-2 mb-8"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span
                className="text-xs font-mono text-muted-foreground tracking-widest uppercase"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                AI Engineer @ FPT · since 10 Sep 2026
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-6xl md:text-8xl font-black text-foreground leading-none tracking-tight mb-4 uppercase"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                letterSpacing: "-0.02em",
              }}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: easeOut }}
            >
              NGUYỄN MINH
              <br />
              <span className="text-primary">PHÚ QUANG</span>
            </motion.h1>

            <motion.div
              className="flex items-center gap-3 mb-8 h-10"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              <Terminal
                size={16}
                className="text-primary flex-shrink-0"
              />
              <span
                className="text-lg md:text-2xl font-mono text-muted-foreground"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {typed}
                <span className="animate-pulse text-primary">
                  |
                </span>
              </span>
            </motion.div>

            <motion.p
              className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-10"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55, ease: easeOut }}
            >
              AI Engineer at FPT, based in HCMC. Software Engineering
              graduate. I like taking things apart
              until they make sense — laptops, APIs, and
              occasionally my weekend. Then I put them back
              together so people can actually use them.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5, ease: easeOut }}
            >
              <motion.button
                onClick={() => scrollTo("projects")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shine flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-mono font-semibold hover:bg-accent transition-colors tracking-wide group"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Show me the work
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>
              <motion.button
                onClick={() => scrollTo("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 border border-border text-foreground/80 px-6 py-3 text-sm font-mono font-semibold hover:border-primary/60 hover:text-foreground transition-colors tracking-wide"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                <Mail size={14} />
                Say hi
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={reduce ? false : { opacity: 0, x: 28, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: easeOut }}
          >
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-primary" />
              <div className="bg-[#141414] p-2 pb-10 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] -rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src={imgAbout}
                  alt="Nguyễn Minh Phú Quang with teammates"
                  className="w-full aspect-[4/5] object-cover"
                />
                <p
                  className="absolute bottom-3 left-0 right-0 text-center text-[10px] tracking-widest uppercase text-muted-foreground"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Real life · not a stock photo
                </p>
              </div>
              <div
                className="mt-6 bg-background/90 backdrop-blur-sm border border-border p-4 font-mono text-xs rotate-1"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-muted-foreground ml-2 text-[10px]">
                    whoami.ts
                  </span>
                </div>
                <div className="text-muted-foreground">
                  <span className="text-primary">const</span> quang = {"{"}
                  <br />
                  {"  "}
                  <span className="text-accent">from</span>:{" "}
                  <span className="text-foreground/70">
                    &quot;HCMC, usually near a charger&quot;
                  </span>
                  ,
                  <br />
                  {"  "}
                  <span className="text-accent">studies</span>:{" "}
                  <span className="text-foreground/70">
                    &quot;SE grad · Nov 2026&quot;
                  </span>
                  ,
                  <br />
                  {"  "}
                  <span className="text-accent">hobby</span>:{" "}
                  <span className="text-foreground/70">
                    &quot;staring at bugs until they confess&quot;
                  </span>
                  ,
                  <br />
                  {"  "}
                  <span className="text-accent">now</span>:{" "}
                  <span className="text-green-400">
                    &quot;AI Engineer @ FPT&quot;
                  </span>
                  <br />
                  {"}"}
                </div>
              </div>
            </div>
          </motion.div>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-px border border-border/50">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-card/50 p-6 text-center border-r border-border/50 last:border-r-0"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: easeOut }}
              >
                <div
                  className="text-3xl md:text-4xl font-black text-primary mb-1"
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                  }}
                >
                  <StatValue value={s.value} />
                </div>
                <div
                  className="text-xs font-mono text-muted-foreground tracking-widest uppercase"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <button
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        >
          <ChevronDown size={20} />
        </button>
      </section>

      <NowSection onContact={() => scrollTo("contact")} />

      <section
        id="about"
        className="py-24 border-t border-border scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div className="relative">
                <div className="relative overflow-hidden border border-white/10">
                  <img
                    src={imgMeandCat|| imgAbout}
                    alt="Life outside the editor"
                    className="w-full h-80 md:h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  <p
                    className="absolute bottom-4 left-4 right-4 text-xs font-mono text-white/80"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Pizza, trà sữa, intern brain — still me.
                  </p>
                </div>
                <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-primary" />
                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-primary" />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs font-mono text-primary tracking-widest uppercase"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  01 / About
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <h2
                className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-none"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                STILL A PERSON
                <br />
                NOT JUST
                <br />
                <span className="text-primary">THE STACK</span>
              </h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
                <p>
                  I&apos;m Quang. I live in Ho Chi Minh City,
                  study IT, and have a hobby of staring at a bug
                  until it blinks first. I didn&apos;t catch
                  coding from a textbook. I caught it from
                  breaking something, Googling at 1am, and that
                  weirdly good feeling when it finally runs.
                </p>
                <p>
                  School taught me the names of things.
                  Interning taught me the rest: unlabeled
                  documents, teachers who need a plan by
                  tomorrow, and code that has to survive Monday
                  morning. I like that version better — a bit
                  messy, actually useful.
                </p>
                <p>
                  I speak Vietnamese, English (TOEIC 890 — I
                  still overthink emails), and Python when
                  it&apos;s in a good mood. I don&apos;t know
                  everything. I do stay with a problem until the
                  cà phê is gone and the answer isn&apos;t.
                </p>
              </div>

              <div
                className="mt-8 flex flex-wrap gap-6 text-sm font-mono text-muted-foreground"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-primary" />
                  <span>Ho Chi Minh City</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar
                    size={13}
                    className="text-primary"
                  />
                  <span>AI Engineer @ FPT</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={13} className="text-primary" />
                  <span>Open to collabs &amp; talks</span>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href="https://github.com/quangg1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all rounded-sm"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/quang-nguy%E1%BB%85n-89b96a291"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all rounded-sm"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenminhphuquang123@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all rounded-sm"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-16">
            {ABOUT_TRAITS.map((trait, i) => (
              <motion.div
                key={trait.title}
                className="border border-border bg-card/40 p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: easeOut }}
                whileHover={{ y: -6, borderColor: "rgba(220,38,38,0.35)" }}
              >
                <div className="flex items-center gap-2 mb-3 text-primary">
                  {trait.icon}
                  <h3
                    className="text-sm font-bold tracking-wide text-foreground"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      fontSize: "1.05rem",
                    }}
                  >
                    {trait.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {trait.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="human"
        className="py-24 border-t border-border bg-card/30 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              02 / Human
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <Reveal>
            <h2
              className="text-4xl md:text-5xl font-black text-foreground leading-none mb-4"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              HOW I SHOW UP
              <span className="text-primary"> AT WORK</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mb-14 text-sm md:text-base leading-relaxed">
              Stacks are easy to list. This is the rest — personality,
              hobbies, and the soft skills that decide whether someone
              survives an office, not just a coding test.
            </p>
          </Reveal>

          <div className="mb-16">
            <p
              className="text-xs font-mono text-primary tracking-widest uppercase mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Personality
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {PERSONALITY.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="border border-border bg-background/60 p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.5,
                    ease: easeOut,
                  }}
                  whileHover={{
                    y: -5,
                    borderColor: "rgba(220,38,38,0.4)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-3 text-primary">
                    {item.icon}
                    <h3
                      className="font-bold text-foreground"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1.1rem",
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <p
              className="text-xs font-mono text-primary tracking-widest uppercase mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Interests
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {INTERESTS.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-4 border border-border bg-background/40 p-5"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.45,
                    ease: easeOut,
                  }}
                  whileHover={{
                    borderColor: "rgba(220,38,38,0.35)",
                  }}
                >
                  <span className="text-primary mt-0.5 shrink-0">
                    {item.icon}
                  </span>
                  <div>
                    <h3
                      className="font-bold text-foreground mb-1"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1.05rem",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p
              className="text-xs font-mono text-primary tracking-widest uppercase mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Life skills · office ready
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {LIFE_SKILLS.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="border border-border bg-card p-6 relative overflow-hidden"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.45,
                    ease: easeOut,
                  }}
                  whileHover={{
                    y: -4,
                    borderColor: "rgba(220,38,38,0.4)",
                  }}
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/70" />
                  <div className="flex items-center gap-2 mb-3 text-primary">
                    {item.icon}
                    <h3
                      className="font-bold text-foreground"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1.1rem",
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="py-24 border-t border-border scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              03 / Skills
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="mb-10">
            <h2
              className="text-4xl md:text-5xl font-black text-foreground leading-none"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              STUFF I
              <span className="text-primary"> REACH FOR</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((group, gi) => (
              <motion.div
                key={group.category}
                className="border border-border bg-card p-6 rounded-sm"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: gi * 0.07, duration: 0.5, ease: easeOut }}
                whileHover={{ y: -6, borderColor: "rgba(220,38,38,0.4)" }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-primary">
                    {group.icon}
                  </span>
                  <span
                    className="text-xs font-mono tracking-widest uppercase text-muted-foreground"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {group.category}
                  </span>
                </div>
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 mb-3 last:mb-0"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    <span className="text-sm font-mono text-foreground/80">
                      {skill}
                    </span>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <p
              className="text-xs font-mono text-muted-foreground mb-4 tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              Also on speaking terms with:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Firebase",
                "MySQL",
                "AWS (EC2/S3)",
                "Jest",
                "Redux",
                "GraphQL",
                "UI/UX",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono text-muted-foreground border border-border px-3 py-1 rounded-sm hover:border-primary/40 hover:text-foreground/80 transition-colors"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="py-24 border-t border-border scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              04 / Projects
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <h2
              className="text-4xl md:text-5xl font-black text-foreground leading-none"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              FEATURED
              <span className="text-primary"> WORK</span>
            </h2>
            <a
              href="https://github.com/quangg1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase group"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
                The rest lives here
              <ArrowRight
                size={12}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>

          <ProjectSlider />
        </div>
      </section>

      <GitHubSection />

      <section
        id="experience"
        className="py-24 border-t border-border bg-card/30 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              06 / Experience
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <h2
              className="text-4xl md:text-5xl font-black text-foreground leading-none"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              WHERE I
              <span className="text-primary"> SHOWED UP</span>
            </h2>
          </div>

          <div className="relative">
            <div
              className="absolute left-0 top-0 bottom-0 w-px bg-border hidden md:block"
              style={{ left: "191px" }}
            />

            <div className="space-y-0">
              {EXPERIENCE.map((exp, i) => (
                <div
                  key={i}
                  className="group relative flex flex-col md:flex-row gap-6 md:gap-12 border-b border-border py-8 last:border-b-0 hover:bg-card/30 transition-colors px-4 -mx-4"
                >
                  <div className="md:w-48 md:text-right flex-shrink-0">
                    <div
                      className="text-xs font-mono text-muted-foreground tracking-widest mb-1"
                      style={{
                        fontFamily:
                          "'JetBrains Mono', monospace",
                      }}
                    >
                      {exp.period}
                    </div>
                    <div
                      className="text-sm font-bold text-primary"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1rem",
                      }}
                    >
                      {exp.company}
                    </div>
                    <div
                      className="flex items-center gap-1 text-xs text-muted-foreground md:justify-end mt-1"
                      style={{
                        fontFamily:
                          "'JetBrains Mono', monospace",
                      }}
                    >
                      <MapPin size={10} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <div
                    className="hidden md:flex items-start pt-1.5 flex-shrink-0"
                    style={{ marginLeft: "-4.5px" }}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary border-2 border-background group-hover:scale-125 transition-transform" />
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-lg font-bold text-foreground mb-3"
                      style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: "1.25rem",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono text-primary/70 border border-primary/20 px-2 py-0.5 rounded-sm"
                          style={{
                            fontFamily:
                              "'JetBrains Mono', monospace",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <InternshipGallery />
        </div>
      </section>
      <section
        id="education"
        className="py-24 border-t border-border scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              07 / Education
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-foreground leading-none mb-10"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            SCHOOL &
            <span className="text-primary"> PAPER</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="border border-border bg-card p-8">
              <p className="text-xs font-mono text-primary mb-2">
                {EDUCATION.period}
              </p>
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                {EDUCATION.degree}
              </h3>
              <p className="text-muted-foreground mb-1">
                {EDUCATION.major}
              </p>
              <p className="text-sm font-mono text-muted-foreground">
                {EDUCATION.school}
              </p>
            </div>
            <div className="space-y-4">
              {CERTS.map((c) => (
                <div
                  key={c.name}
                  className="border border-border bg-card/50 p-6"
                >
                  <p
                    className="font-bold text-foreground"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                    }}
                  >
                    {c.name}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground mt-1">
                    {c.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        id="contact"
        className="py-24 border-t border-border scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-16">
            <span
              className="text-xs font-mono text-primary tracking-widest uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              08 / Contact
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2
                className="text-4xl md:text-5xl font-black text-foreground leading-none mb-6"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                SAY HI,
                <br />
                <span className="text-primary">SERIOUSLY</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm md:text-base">
                Got an AI project, a collab, a question, or a meme about
                bugs? Inbox is open. I reply faster than I
                refactor.
              </p>

              <div
                className="space-y-4 font-mono text-sm"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenminhphuquang123@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail size={14} className="text-primary" />
                  <span>nguyenminhphuquang123@gmail.com</span>
                  <ArrowRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
                <a
                  href="https://github.com/quangg1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Github size={14} className="text-primary" />
                  <span>github.com/quangg1</span>
                  <ArrowRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/quang-nguy%E1%BB%85n-89b96a291"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Linkedin
                    size={14}
                    className="text-primary"
                  />
                  <span>
                    linkedin.com/in/quang-nguyễn-89b96a291
                  </span>
                  <ArrowRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span
            className="font-mono text-xs text-muted-foreground"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            © 2026 Nguyễn Minh Phú Quang. Built with React,
            cà phê, and a little panic.
          </span>
          <div
            className="flex items-center gap-2 text-xs font-mono text-muted-foreground"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse inline-block" />
            Seeking internships (and cà phê)
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("quang-intro");
                setShowIntro(true);
                scrollToId("hero");
              }}
              className="ml-3 text-primary/80 hover:text-primary underline-offset-2 hover:underline"
            >
              Replay intro
            </button>
          </div>
        </div>
      </footer>
    </div>
    </SmoothScroll>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Hello Quang — ${form.name}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=nguyenminhphuquang123@gmail.com&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-primary/30 bg-primary/5 p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[300px]">
        <div className="w-12 h-12 border-2 border-primary flex items-center justify-center">
          <Zap size={20} className="text-primary" />
        </div>
        <div>
          <p
            className="font-bold text-foreground mb-1"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: "1.25rem",
            }}
          >
            Inbox caught it.
          </p>
          <p
            className="text-sm text-muted-foreground font-mono"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            I&apos;ll write back — probably after one more compile.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Name
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="w-full bg-card border border-border px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors font-mono rounded-sm"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          placeholder="Your name"
        />
      </div>
      <div>
        <label
          className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Email
        </label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="w-full bg-card border border-border px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors font-mono rounded-sm"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label
          className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Message
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          className="w-full bg-card border border-border px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors font-mono rounded-sm resize-none"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          placeholder="Hi Quang, I have a thing..."
        />
      </div>
      <button
        type="submit"
        className="btn-shine w-full bg-primary text-primary-foreground py-3 text-sm font-mono font-bold tracking-widest uppercase hover:bg-accent transition-colors flex items-center justify-center gap-2 group"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        Send Message
        <ArrowRight
          size={14}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>
    </form>
  );
}