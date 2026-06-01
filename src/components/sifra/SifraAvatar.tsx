import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import sifraImage from "../../../Sifra.png";

export function SifraAvatar() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [8, -8]);
  const rotX = useTransform(sy, [-1, 1], [-6, 6]);
  const tx = useTransform(sx, [-1, 1], [-14, 14]);
  const ty = useTransform(sy, [-1, 1], [-10, 10]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mx.set(nx); my.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="relative mx-auto w-full max-w-[520px]" style={{ perspective: 1200 }}>
      {/* halo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora opacity-70 blur-3xl" />
      </div>

      <motion.div
        style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[2.5rem] border border-white/10 glass"
      >
        <motion.img
          src={sifraImage}
          alt="SIFRA — AI companion avatar"
          style={{ x: tx, y: ty }}
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          draggable={false}
        />

        {/* color grade overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--background)] via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 mix-blend-color"
          style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 230 / 0.4), transparent 50%, oklch(0.6 0.25 290 / 0.35))" }}
        />

        {/* scan line */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[color:var(--cyan)] to-transparent opacity-70"
            style={{ animation: "scanline 4.5s linear infinite" }}
          />
        </div>

        {/* HUD chips */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.25em] backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan)] shadow-[0_0_8px_var(--cyan)]" />
          Neural-Link Active
        </div>
        <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.25em] backdrop-blur">
          ID·SIFRA-01
        </div>

        {/* data streams */}
        <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-2 p-4">
          {[
            { k: "Focus", v: "98%" },
            { k: "Memory", v: "∞" },
            { k: "Latency", v: "12ms" },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 backdrop-blur">
              <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{s.k}</div>
              <div className="text-sm font-medium text-gradient">{s.v}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* floating orbs */}
      <span className="absolute -left-6 top-10 h-3 w-3 rounded-full bg-[color:var(--cyan)] shadow-[0_0_20px_var(--cyan)]" style={{ animation: "float-slow 6s ease-in-out infinite" }} />
      <span className="absolute -right-4 bottom-24 h-2 w-2 rounded-full bg-[color:var(--violet)] shadow-[0_0_18px_var(--violet)]" style={{ animation: "float-slow 7s ease-in-out infinite reverse" }} />
    </div>
  );
}
