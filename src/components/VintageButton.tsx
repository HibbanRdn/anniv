import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type VintageButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function VintageButton({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: VintageButtonProps) {
  return (
    <motion.button
      className={`vintage-button vintage-button--${variant} ${className}`}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
      type={type}
      {...props}
    >
      {children}
    </motion.button>
  );
}
