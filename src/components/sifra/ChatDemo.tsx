import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const FULL_REPLY =
  "I've reviewed your priorities. Here's an optimized schedule designed to maximize focus while maintaining work-life balance.";

export function ChatDemo() {
  const [phase, setPhase] = useState<"idle" | "typing" | "thinking" | "stream" | "done">("idle");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setPhase("typing"), 600));
    timers.push(window.setTimeout(() => setPhase("thinking"), 2200));
    timers.push(window.setTimeout(() => setPhase("stream"), 3600));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase !== "stream") return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setTyped(FULL_REPLY.slice(0, i));
      if (i >= FULL_REPLY.length) {
        clearInterval(id);
        setPhase("done");
      }
    }, 28);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <div className="glass relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl p-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-[color:var(--cyan)]/70" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[color:var(--cyan)]" />
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">SIFRA · Live Session</span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">v∞ Neural</span>
      </div>

      <div className="space-y-5 py-6">
        {/* user msg */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: phase !== "idle" ? 1 : 0, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-end"
        >
          <div className="max-w-[80%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
            Help me plan my week.
          </div>
        </motion.div>

        {/* sifra reply */}
        {phase !== "idle" && phase !== "typing" && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3"
          >
            <div className="mt-1 h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-[color:var(--cyan)] via-[color:var(--electric)] to-[color:var(--violet)] shadow-[0_0_18px_var(--electric)]" />
            <div className="relative max-w-[85%] rounded-2xl rounded-tl-sm border border-[color:var(--electric)]/20 bg-[color:var(--electric)]/[0.06] px-4 py-3 text-sm leading-relaxed">
              {phase === "thinking" && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <NeuralThinking />
                  <span className="text-xs tracking-wide">neural inference…</span>
                </div>
              )}
              {(phase === "stream" || phase === "done") && (
                <span>
                  {typed}
                  {phase === "stream" && <span className="ml-0.5 inline-block h-3 w-[2px] translate-y-[2px] bg-[color:var(--cyan)]" style={{ animation: "blink 1s steps(2) infinite" }} />}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Ask SIFRA</span>
        <span className="ml-auto h-6 w-px bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-[color:var(--violet)] shadow-[0_0_10px_var(--violet)]" />
      </div>
    </div>
  );
}

function NeuralThinking() {
  return (
    <div className="flex items-end gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className="block w-[3px] rounded-full bg-[color:var(--cyan)]"
          animate={{ height: ["6px", "16px", "6px"] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </div>
  );
}
