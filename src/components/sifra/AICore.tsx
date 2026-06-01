import { motion } from "framer-motion";

export function AICore({ size = 280 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* outer pulse rings */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute inset-0 rounded-full border border-[color:var(--cyan)]/40"
          style={{ animation: `pulse-ring 3.2s ${i * 1.1}s ease-out infinite` }}
        />
      ))}
      {/* orbits */}
      <motion.div
        className="absolute inset-0 rounded-full border border-[color:var(--electric)]/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1 rounded-full bg-[color:var(--cyan)] shadow-[0_0_12px_var(--cyan)]" />
      </motion.div>
      <motion.div
        className="absolute inset-6 rounded-full border border-[color:var(--violet)]/40"
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1 rounded-full bg-[color:var(--violet)] shadow-[0_0_10px_var(--violet)]" />
      </motion.div>
      {/* core */}
      <motion.div
        className="absolute inset-[28%] rounded-full bg-aurora glow"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at 35% 30%, oklch(0.95 0.12 210), oklch(0.6 0.25 290) 60%, oklch(0.18 0.05 260) 100%)",
        }}
      />
      <div className="absolute inset-[44%] rounded-full bg-white/90 blur-[2px]" />
    </div>
  );
}
