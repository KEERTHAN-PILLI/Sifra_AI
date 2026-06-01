import { motion } from "framer-motion";

const NODES = [
  { label: "Preferences", x: 50, y: 18 },
  { label: "Goals", x: 82, y: 30 },
  { label: "Notes", x: 88, y: 62 },
  { label: "Projects", x: 68, y: 84 },
  { label: "Tasks", x: 32, y: 84 },
  { label: "Contacts", x: 12, y: 62 },
  { label: "Meetings", x: 18, y: 30 },
];

export function MemoryGraph() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.95 0.15 200)" />
            <stop offset="60%" stopColor="oklch(0.6 0.25 290)" />
            <stop offset="100%" stopColor="oklch(0.18 0.05 260)" />
          </radialGradient>
        </defs>
        {NODES.map((n, i) => (
          <motion.line
            key={i}
            x1="50" y1="50" x2={n.x} y2={n.y}
            stroke="oklch(0.78 0.18 230)" strokeOpacity="0.4" strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08 }}
          />
        ))}
        {NODES.map((a, i) =>
          NODES.slice(i + 1).map((b, j) => (
            <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke="oklch(0.9 0.16 200)" strokeOpacity="0.08" strokeWidth="0.15" />
          )),
        )}
        <circle cx="50" cy="50" r="6" fill="url(#core)" />
        <circle cx="50" cy="50" r="9" fill="none" stroke="oklch(0.78 0.18 230)" strokeOpacity="0.3" strokeWidth="0.2">
          <animate attributeName="r" values="6;14;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
      {NODES.map((n, i) => (
        <motion.div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.07, type: "spring" }}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] tracking-wide backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan)] shadow-[0_0_8px_var(--cyan)]" />
            {n.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
