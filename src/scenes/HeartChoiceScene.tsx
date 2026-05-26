import { useState } from "react";
import { motion } from "motion/react";
import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

const hearts = [
  { label: "SMP", color: "rose" },
  { label: "First date", color: "blush" },
  { label: "Ginda", color: "gold" },
  { label: "Random kita", color: "cream" },
];

type HeartChoiceSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function HeartChoiceScene({ onBack, onProceed }: HeartChoiceSceneProps) {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <SceneShell eyebrow="Pick a heart">
      <h1>
        Pilih satu hati
        <span>buat lanjut</span>
      </h1>
      <p className="scene-lead">
        Bebas pilih yang mana. Tapi kalau pilih yang Ginda, ya berarti kamu sudah
        mengakui kamu lucu.
      </p>
      <div className="heart-grid">
        {hearts.map((heart) => (
          <motion.button
            className={`heart-choice heart-choice--${heart.color} ${
              picked === heart.label ? "heart-choice--picked" : ""
            }`}
            key={heart.label}
            onClick={() => setPicked(heart.label)}
            whileHover={{ y: -5, rotate: -1 }}
            whileTap={{ scale: 0.94 }}
            type="button"
          >
            <span className="heart-shape" aria-hidden="true" />
            <span>{heart.label}</span>
          </motion.button>
        ))}
      </div>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed} disabled={!picked}>
          {picked ? "Proceed" : "Pilih dulu"}
        </VintageButton>
      </div>
    </SceneShell>
  );
}
