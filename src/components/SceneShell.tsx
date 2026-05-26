import { motion } from "motion/react";
import type { ReactNode } from "react";

type SceneShellProps = {
  children: ReactNode;
  eyebrow?: string;
  className?: string;
  align?: "center" | "split";
};

export function SceneShell({
  children,
  eyebrow,
  className = "",
  align = "center",
}: SceneShellProps) {
  return (
    <motion.section
      className={`scene-shell scene-shell--${align} ${className}`}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? <p className="scene-eyebrow">{eyebrow}</p> : null}
      {children}
    </motion.section>
  );
}
