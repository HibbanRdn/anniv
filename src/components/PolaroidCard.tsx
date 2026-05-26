import { motion } from "motion/react";
import type { Memory } from "../types/memory";

type PolaroidCardProps = {
  memory: Memory;
  index: number;
  onOpen: (memory: Memory) => void;
};

export function PolaroidCard({ memory, index, onOpen }: PolaroidCardProps) {
  const tilt = index % 2 === 0 ? "polaroid-card--tilt-left" : "polaroid-card--tilt-right";

  return (
    <motion.button
      className={`polaroid-card polaroid-card--${memory.type} ${tilt}`}
      onClick={() => onOpen(memory)}
      initial={{ opacity: 0, y: 18, rotate: index % 2 === 0 ? -2 : 2 }}
      animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
      transition={{ delay: index * 0.035, duration: 0.32 }}
      whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      type="button"
    >
      <span className="polaroid-card__photo-wrap">
        <img
          src={memory.image}
          alt={memory.title}
          className="polaroid-card__photo"
          style={{
            objectFit: memory.objectFit,
            objectPosition: memory.objectPosition,
          }}
        />
      </span>
      <span className="polaroid-card__caption">
        <span>{memory.title}</span>
        <small>{memory.shortCaption}</small>
      </span>
    </motion.button>
  );
}
