import { AnimatePresence, motion } from "motion/react";
import type { Memory } from "../types/memory";
import { VintageButton } from "./VintageButton";

type MemoryModalProps = {
  memory: Memory | null;
  total: number;
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
};

export function MemoryModal({
  memory,
  total,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}: MemoryModalProps) {
  return (
    <AnimatePresence>
      {memory ? (
        <motion.div
          className="memory-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
        >
          <button className="memory-modal__scrim" onClick={onClose} type="button" aria-label="Tutup" />
          <motion.div
            className="memory-modal__panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.34 }}
          >
            <button className="memory-modal__close" onClick={onClose} type="button" aria-label="Tutup">
              ×
            </button>
            <div className={`memory-modal__image memory-modal__image--${memory.type}`}>
              <img
                src={memory.image}
                alt={memory.title}
                style={{
                  objectFit: memory.objectFit,
                  objectPosition: memory.objectPosition,
                }}
              />
            </div>
            <div className="memory-modal__copy">
              <p className="scene-eyebrow">
                {currentIndex + 1} / {total}
                {memory.location ? ` · ${memory.location}` : ""}
              </p>
              <h2>{memory.title}</h2>
              <p>{memory.story}</p>
              <div className="memory-modal__actions">
                <VintageButton variant="secondary" onClick={onPrevious}>
                  Back
                </VintageButton>
                <VintageButton onClick={onNext}>Next</VintageButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
