import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";
import { anniversary } from "../data/scenes";

type ClosingSceneProps = {
  onRestart: () => void;
};

export function ClosingScene({ onRestart }: ClosingSceneProps) {
  return (
    <SceneShell eyebrow="Happy 1st anniversary">
      <p className="date-range">
        {anniversary.startDate} — {anniversary.endDate}
      </p>
      <h1>
        Makasih ya,
        <span>udah milih aku</span>
      </h1>
      <p className="scene-lead">
        Padahal kamu udah tahu aku seaneh apa. Satu tahun sebagai pasangan, dan aku
        masih pengen lanjut gangguin kamu dengan cara yang lebih niat.
      </p>
      <div className="scene-actions">
        <VintageButton onClick={onRestart}>Ulang dari awal</VintageButton>
      </div>
    </SceneShell>
  );
}
