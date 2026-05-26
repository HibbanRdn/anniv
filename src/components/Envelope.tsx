import { motion } from "motion/react";

type EnvelopeProps = {
  isOpen: boolean;
  onOpen: () => void;
};

export function Envelope({ isOpen, onOpen }: EnvelopeProps) {
  return (
    <motion.button
      className={`envelope ${isOpen ? "envelope--open" : ""}`}
      onClick={onOpen}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      type="button"
      aria-label="Buka amplop"
    >
      <span className="envelope__back" />
      <span className="envelope__letter">
        <span>Saffa</span>
      </span>
      <span className="envelope__front" />
      <span className="envelope__flap" />
    </motion.button>
  );
}
