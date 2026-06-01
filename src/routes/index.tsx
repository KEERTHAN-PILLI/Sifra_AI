import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Brain, ListChecks, CalendarClock, MessageSquare, Microscope,
  Building2, GraduationCap, Workflow, Library, ShieldCheck,
  Sparkles, Network, Zap, Users, Telescope, Bot, Search,
  PlayCircle, ArrowUpRight, MessageCircle, Smartphone, Send,
  CheckCircle2, Mic, Lock, Clock3, Volume2, BellRing, AudioLines,
  Radio, Smile, Power, Waves,
} from "lucide-react";
import { NeuralBackground } from "@/components/sifra/NeuralBackground";
import { AICore } from "@/components/sifra/AICore";
import { MagneticButton } from "@/components/sifra/MagneticButton";
import { CursorGlow } from "@/components/sifra/CursorGlow";
import { ChatDemo } from "@/components/sifra/ChatDemo";
import { MemoryGraph } from "@/components/sifra/MemoryGraph";
import { SifraAvatar } from "@/components/sifra/SifraAvatar";
import sifraImage from "../../Sifra.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SIFRA — The AI That Understands, Remembers & Works For You" },
      { name: "description", content: "SIFRA is an ultra-intelligent AI companion and personal operating system. Memory, planning, automation, and communication — secure by design." },
      { property: "og:title", content: "SIFRA — Your Personal AI Operating System" },
      { property: "og:description", content: "Meet SIFRA: the AI companion that thinks, remembers and works alongside you." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SifraPage,
});

const CAPABILITIES = [
  { icon: Brain, title: "Personal Memory", body: "Remembers important details, preferences and context — across every conversation." },
  { icon: ListChecks, title: "Task Management", body: "Tracks tasks and orchestrates workflows so nothing slips through the cracks." },
  { icon: CalendarClock, title: "Smart Scheduling", body: "Optimises your calendar, surfaces reminders and protects deep work." },
  { icon: MessageSquare, title: "Communication Assistant", body: "Drafts emails, replies and messages in your voice, instantly." },
  { icon: Microscope, title: "AI Research", body: "Performs deep, structured research and synthesises clear conclusions." },
  { icon: Building2, title: "Business Operations", body: "Supports teams, ops and decisions with always-on intelligence." },
  { icon: GraduationCap, title: "Learning Companion", body: "Tutors you on anything, adapting to how you learn best." },
  { icon: Workflow, title: "AI Automation", body: "Automates repetitive work end-to-end with autonomous agents." },
  { icon: Library, title: "Personal Knowledge Base", body: "Stores and retrieves every note, idea and insight instantly." },
  { icon: ShieldCheck, title: "Secure Vault", body: "Sensitive data is encrypted, isolated and entirely yours." },
];

const WHATSAPP_MESSAGES = [
  { from: "user", text: "SIFRA, remind me about the client call and prepare key points." },
  { from: "sifra", text: "Done. I found the call at 4:30 PM, added a reminder, and drafted 5 talking points." },
  { from: "user", text: "Also explain the proposal risk in simple words." },
  { from: "sifra", text: "The main risk is timeline pressure. I suggest asking for one extra review day before sign-off." },
];

const WHATSAPP_FEATURES = [
  { icon: MessageCircle, label: "Ask doubts directly" },
  { icon: Mic, label: "Voice-note ready assistant" },
  { icon: Clock3, label: "Reminders and follow-ups" },
  { icon: Lock, label: "Private personal context" },
];

const VOICE_FEATURES = [
  { icon: Volume2, title: "Human-like voice", body: "SIFRA answers naturally with calm pacing, friendly tone, and clear explanations." },
  { icon: BellRing, title: "Time-to-time reminders", body: "She reminds you about tasks, meetings, habits, and follow-ups at the right moment." },
  { icon: AudioLines, title: "Live question answering", body: "Turn voice mode on, ask anything, and receive instant spoken responses." },
  { icon: Smile, title: "Expressive avatar", body: "The AI avatar appears with attentive, thinking, and speaking expression states." },
];

const VOICE_STATES = ["Listening", "Thinking", "Speaking", "Reminding"];

const VOICE_REMINDERS = [
  ["09:00", "Daily plan review"],
  ["13:30", "Submit project update"],
  ["18:00", "Follow up with client"],
];

const POWERS = [
  { icon: Network, label: "Multi-Agent Intelligence" },
  { icon: Search, label: "Deep Research" },
  { icon: Workflow, label: "Project Management" },
  { icon: Bot, label: "Personal Assistant" },
  { icon: Zap, label: "Automation Workflows" },
  { icon: Library, label: "Knowledge Engine" },
  { icon: Telescope, label: "Strategic Planning" },
  { icon: Users, label: "Team Collaboration" },
  { icon: MessageSquare, label: "Meeting Intelligence" },
  { icon: Sparkles, label: "Predictive Suggestions" },
];

function SifraPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });

  const coreScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1.2, 0.8]);
  const coreOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 1, 0, 1, 0, 1]);
  const captionY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const captions = [
    "Initialising neural core",
    "Forming synaptic network",
    "Awakening intelligence",
    "Meet SIFRA",
  ];
  const captionIndex = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 3]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CursorGlow />
      <Nav />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="absolute inset-0 -z-10 bg-aurora opacity-70" />
        <div className="absolute inset-0 -z-10 grid-bg" />
        <div className="absolute inset-0 -z-10 noise" />

        <div className="absolute inset-0 -z-10 h-full">
          <NeuralBackground density={80} />
        </div>

        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto mb-10 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />
            Personal AI Operating System
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-10 flex justify-center"
          >
            <AICore size={180} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-balance text-5xl font-semibold leading-[1.05] md:text-7xl lg:text-[88px]"
          >
            Meet <span className="text-gradient">SIFRA</span>
            <span className="block pt-3 text-2xl font-normal text-muted-foreground md:text-3xl lg:text-4xl">
              The AI that understands, remembers,<br className="hidden md:block" /> organises and works for you.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            An intelligent companion that helps manage your work, tasks, conversations, ideas, memories, schedules and goals — securely and effortlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton variant="primary">
              Start With SIFRA <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="ghost">
              <PlayCircle className="h-4 w-4" /> Watch AI Demo
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* CINEMATIC SCROLL SEQUENCE */}
      <section ref={scrollRef} className="relative h-[300vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-aurora opacity-50" />
          <div className="absolute inset-0 grid-bg opacity-60" />
          <NeuralBackground density={120} />
          <motion.div style={{ scale: coreScale, opacity: coreOpacity }} className="relative">
            <AICore size={360} />
          </motion.div>
          <motion.div style={{ opacity: captionOpacity, y: captionY }} className="absolute bottom-24 left-0 right-0 text-center">
            <Caption index={captionIndex} captions={captions} />
          </motion.div>
        </div>
      </section>

      {/* AVATAR SECTION */}
      <Section eyebrow="Avatar" title={<>An intelligence with a <span className="text-gradient">face</span>.</>}>
        <div className="grid items-center gap-16 md:grid-cols-2">
          <SifraAvatar />
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              SIFRA isn't a chatbot. She's a presence — calm, attentive, and always listening at the edge of your day.
              Her gaze follows yours, her thinking ripples through holographic particles, and her memory shapes every reply.
            </p>
            <ul className="space-y-3 text-sm">
              {[
                "Eye tracking that follows your cursor in real time",
                "Reactive neural glow tied to your interactions",
                "Floating data streams visualising live cognition",
                "Trustworthy, elegant, never robotic",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[color:var(--cyan)] shadow-[0_0_8px_var(--cyan)]" />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>
            <MagneticButton variant="ghost"><Sparkles className="h-4 w-4" /> Meet your SIFRA</MagneticButton>
          </div>
        </div>
      </Section>

      {/* VOICE ASSISTANT */}
      <Section eyebrow="Voice" title={<>Talk with SIFRA like a <span className="text-gradient">real assistant</span>.</>}>
        <VoiceAssistant />
      </Section>

      {/* WHATSAPP INTERACTION */}
      <Section eyebrow="WhatsApp" title={<>SIFRA now connects <span className="text-gradient">directly on WhatsApp</span>.</>}>
        <WhatsAppBridge />
      </Section>

      {/* CAPABILITIES */}
      <Section eyebrow="Capabilities" title={<>What SIFRA <span className="text-gradient">can do</span>.</>}>
        <CapabilitiesGrid />
      </Section>

      {/* CHAT DEMO */}
      <Section eyebrow="Live Demo" title={<>A conversation with the <span className="text-gradient">future</span>.</>}>
        <ChatDemo />
      </Section>

      {/* MEMORY */}
      <Section eyebrow="Memory" title={<>SIFRA <span className="text-gradient">never forgets</span> what matters.</>}>
        <div className="grid items-center gap-16 md:grid-cols-2">
          <MemoryGraph />
          <div className="space-y-5">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Every preference, project, conversation and goal is woven into a living neural graph.
              SIFRA recalls context the moment you need it — and grows sharper with every interaction.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {["Preferences", "Goals", "Notes", "Projects", "Tasks", "Contacts", "Meetings", "Decisions"].map((t) => (
                <div key={t} className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground">{t}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* SECURITY */}
      <Section eyebrow="Security" title={<>Enterprise-level <span className="text-gradient">security</span>.</>}>
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-[480px]">
            <div className="absolute inset-0 rounded-full bg-aurora opacity-50 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <AICore size={220} />
            </div>
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="shield" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.9 0.16 200)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="oklch(0.6 0.25 290)" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M100 18 L170 48 V100 C170 142 138 172 100 184 C62 172 30 142 30 100 V48 Z"
                fill="none" stroke="url(#shield)" strokeWidth="1.5" strokeLinejoin="round"
              />
              <path d="M100 28 L160 54 V100 C160 138 132 164 100 174 C68 164 40 138 40 100 V54 Z"
                fill="none" stroke="oklch(0.78 0.18 230)" strokeOpacity="0.3" strokeWidth="0.7" />
            </svg>
          </div>
          <ul className="space-y-4">
            {[
              ["End-to-End Encryption", "Every byte protected in transit and at rest."],
              ["Private Memory Storage", "Your data lives in your private vault — never shared."],
              ["Secure Authentication", "Hardware-grade access controls and passkeys."],
              ["User Data Ownership", "Export, revoke or delete anything, anytime."],
              ["Privacy-First Architecture", "Built with zero-knowledge principles from day one."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-[color:var(--cyan)]" />
                <div>
                  <div className="font-medium">{t}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* SUPERPOWERS */}
      <Section eyebrow="Superpowers" title={<>An entire <span className="text-gradient">operating system</span> for your mind.</>}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {POWERS.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group flex flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-[color:var(--electric)]/40 hover:bg-white/[0.04]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[color:var(--cyan)]/20 to-[color:var(--violet)]/20 text-[color:var(--cyan)]">
                <p.icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-medium leading-tight">{p.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ABOUT */}
      <Section eyebrow="About" title={<>More than an <span className="text-gradient">assistant</span>.</>}>
        <p className="mx-auto max-w-3xl text-center text-xl leading-relaxed text-muted-foreground">
          SIFRA is an intelligent AI system designed to help individuals and teams operate at their highest potential.
          By combining memory, reasoning, automation, communication and planning, SIFRA becomes a trusted digital partner that evolves with you.
        </p>
      </Section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden py-32">
        <div className="absolute inset-0 -z-10 bg-aurora opacity-80" />
        <div className="absolute inset-0 -z-10">
          <NeuralBackground density={140} />
        </div>
        <div className="absolute inset-0 -z-10 grid-bg" />

        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="mb-10 flex justify-center"
          >
            <AICore size={220} />
          </motion.div>
          <h2 className="text-balance text-5xl font-semibold leading-tight md:text-7xl">
            Your future starts with <span className="text-gradient">SIFRA</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            The AI that remembers, organises, thinks, plans and works alongside you.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton variant="primary">Launch SIFRA <ArrowUpRight className="h-4 w-4" /></MagneticButton>
            <MagneticButton variant="ghost">Join the Future</MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function VoiceAssistant() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] p-5 md:p-8">
      <div className="absolute inset-0 -z-10 bg-aurora opacity-40" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-40" />

      <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="space-y-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--cyan)]/20 bg-[color:var(--cyan)]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-[color:var(--cyan)]">
            <Radio className="h-4 w-4" />
            Live voice mode
          </div>

          <div className="space-y-4">
            <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Switch on SIFRA Voice Assistant and speak naturally. She listens to your questions, answers out loud,
              remembers your tasks, and brings the avatar forward with live expression feedback while talking.
            </p>
            <div className="flex flex-wrap gap-3">
              {VOICE_STATES.map((state, i) => (
                <motion.span
                  key={state}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-muted-foreground"
                >
                  {state}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VOICE_FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-black/25 p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--cyan)]/10 text-[color:var(--cyan)]">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div className="absolute inset-6 -z-10 rounded-full bg-[color:var(--cyan)]/20 blur-3xl" />
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/65 shadow-[0_30px_100px_-45px_var(--electric)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.22em] text-[color:var(--cyan)]">SIFRA Voice</div>
                <div className="mt-1 text-xs text-muted-foreground">Avatar online · natural conversation active</div>
              </div>
              <motion.button
                animate={{ boxShadow: ["0 0 0 0 oklch(0.9 0.16 200 / 0.2)", "0 0 0 12px oklch(0.9 0.16 200 / 0)"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--cyan)] text-black"
              >
                <Power className="h-5 w-5" />
              </motion.button>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.img
                src={sifraImage}
                alt="SIFRA live voice assistant avatar"
                animate={{ scale: [1.04, 1.08, 1.04], y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover opacity-90"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute inset-0 mix-blend-color" style={{ background: "linear-gradient(135deg, oklch(0.9 0.16 200 / 0.24), transparent 45%, oklch(0.6 0.25 295 / 0.32))" }} />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <div className="rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-xs backdrop-blur">
                  Expression: attentive
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Speaking
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur">
                  <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    <Waves className="h-4 w-4 text-[color:var(--cyan)]" />
                    Live answer
                  </div>
                  <p className="text-sm leading-relaxed">
                    "Your design review starts in 20 minutes. I prepared the agenda and highlighted the pending UI tasks."
                  </p>
                </div>
                <VoiceWave />
              </div>
            </div>

            <div className="grid gap-2 border-t border-white/10 p-4">
              {VOICE_REMINDERS.map(([time, task], i) => (
                <motion.div
                  key={task}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm"
                >
                  <span className="text-muted-foreground">{task}</span>
                  <span className="font-medium text-[color:var(--cyan)]">{time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function VoiceWave() {
  return (
    <div className="flex h-12 items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-5">
      {Array.from({ length: 22 }).map((_, i) => (
        <motion.span
          key={i}
          animate={{ height: [8, 26 + (i % 5) * 4, 10] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.035, ease: "easeInOut" }}
          className="w-1 rounded-full bg-gradient-to-t from-[color:var(--violet)] to-[color:var(--cyan)]"
        />
      ))}
    </div>
  );
}

function WhatsAppBridge() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
      <motion.div
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="space-y-7"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_oklch(0.85_0.18_150)]" />
          WhatsApp interaction update
        </div>
        <p className="max-w-xl text-xl leading-relaxed text-muted-foreground">
          Talk to SIFRA from WhatsApp like a personal assistant in your pocket. Ask doubts, send tasks, plan your day,
          remember personal details, and get clean answers without opening a separate app.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {WHATSAPP_FEATURES.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-200">
                <feature.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium">{feature.label}</span>
            </motion.div>
          ))}
        </div>
        <MagneticButton variant="primary">
          Connect WhatsApp <MessageCircle className="h-4 w-4" />
        </MagneticButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto w-full max-w-[430px]"
      >
        <div className="absolute inset-8 -z-10 rounded-[2rem] bg-emerald-400/20 blur-3xl" />
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 shadow-[0_30px_90px_-40px_oklch(0.82_0.18_150)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-[color:var(--cyan)] text-black">
                <Smartphone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">SIFRA Assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Online on WhatsApp
                </div>
              </div>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-200" />
          </div>
          <div className="space-y-3 p-5">
            {WHATSAPP_MESSAGES.map((message, i) => (
              <motion.div
                key={`${message.from}-${message.text}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.from === "user"
                      ? "rounded-br-md bg-emerald-300 text-black"
                      : "rounded-bl-md border border-white/10 bg-white/[0.06] text-foreground"
                  }`}
                >
                  {message.text}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 p-4">
            <div className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-muted-foreground">
              Ask SIFRA anything...
            </div>
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-300 text-black shadow-[0_0_24px_oklch(0.85_0.18_150_/_0.35)]">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function CapabilitiesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {CAPABILITIES.map((c, i) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: (i % 5) * 0.06 }}
          className="group relative min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--cyan)]/40 hover:bg-white/[0.045]"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan)]/70 to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="absolute -right-14 -top-14 h-32 w-32 rounded-full bg-[color:var(--electric)]/10 blur-2xl opacity-0 transition group-hover:opacity-100" />
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[color:var(--cyan)]/15 to-[color:var(--violet)]/15 text-[color:var(--cyan)]">
              <c.icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="text-base font-semibold leading-tight">{c.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
        </motion.div>
      ))}
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-2.5 backdrop-blur-xl">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-[0.3em]">
          <span className="relative h-6 w-6">
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[color:var(--cyan)] via-[color:var(--electric)] to-[color:var(--violet)] shadow-[0_0_16px_var(--electric)]" />
            <span className="absolute inset-[28%] rounded-full bg-white/90" />
          </span>
          SIFRA
        </a>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          {["Avatar", "Voice", "WhatsApp", "Capabilities", "Memory", "Security", "About"].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-foreground">{n}</a>
          ))}
        </nav>
        <MagneticButton variant="primary" className="!px-4 !py-2 text-xs">
          Start <ArrowUpRight className="h-3.5 w-3.5" />
        </MagneticButton>
      </div>
    </header>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={eyebrow.toLowerCase()} className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 text-[11px] uppercase tracking-[0.4em] text-[color:var(--cyan)]">{eyebrow}</div>
          <h2 className="text-balance text-4xl font-semibold md:text-6xl">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Caption({ index, captions }: { index: import("framer-motion").MotionValue<number>; captions: string[] }) {
  return (
    <div className="relative h-12">
      {captions.map((c, i) => (
        <CaptionLine key={c} index={index} i={i} text={c} />
      ))}
    </div>
  );
}

function CaptionLine({ index, i, text }: { index: import("framer-motion").MotionValue<number>; i: number; text: string }) {
  const opacity = useTransform(index, (v) => Math.max(0, 1 - Math.abs(v - i) * 1.6));
  return (
    <motion.div style={{ opacity }} className="absolute inset-0 text-center text-2xl font-medium tracking-wide md:text-3xl">
      <span className="text-gradient">{text}</span>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted-foreground md:flex-row">
        <div className="tracking-[0.3em]">© SIFRA · ALL FUTURES RESERVED</div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan)] shadow-[0_0_8px_var(--cyan)]" />
          Neural systems online · uptime ∞
        </div>
      </div>
    </footer>
  );
}
