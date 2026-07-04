import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  type?: "submit" | "button";
  className?: string;
}

/** Primary gold CTA with a gentle magnetic pull toward the cursor. */
export default function MagneticButton({
  children,
  type = "button",
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ x: sx, y: sy }}
      className={`gold-material gold-shimmer inline-block cursor-pointer px-9 py-4 font-mono text-xs font-semibold tracking-[0.22em] text-void uppercase transition-shadow hover:shadow-[0_0_36px_rgba(201,162,74,0.25)] ${className}`}
    >
      {children}
    </motion.button>
  );
}
