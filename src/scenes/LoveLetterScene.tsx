import { motion } from "motion/react";
import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";
import { letterParagraphs } from "../data/letter";

type LoveLetterSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function LoveLetterScene({ onBack, onProceed }: LoveLetterSceneProps) {
  return (
    <SceneShell eyebrow="Dear Saffa" className="scene-shell--letter">
      <article className="letter-paper">
        <p className="letter-paper__date">26 Mei 2026</p>
        <h1>
          Buat Saffa,
          <span>alias Ginda</span>
        </h1>
        {letterParagraphs.map((paragraph, index) => (
          <motion.p
            key={paragraph}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + index * 0.08, duration: 0.28 }}
          >
            {paragraph}
          </motion.p>
        ))}
      </article>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
    </SceneShell>
  );
}
