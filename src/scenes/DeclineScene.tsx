import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type DeclineSceneProps = {
  onBack: () => void;
};

export function DeclineScene({ onBack }: DeclineSceneProps) {
  return (
    <SceneShell eyebrow="Eits">
      <div className="tiny-heart tiny-heart--sad" aria-hidden="true" />
      <h1>
        Yah kok ditolak?
        <span>coba lagi dong</span>
      </h1>
      <p className="scene-lead">
        Masa hadiah anniversary ditolak. Aku udah niat lho, jangan bikin aku pura-pura
        tegar.
      </p>
      <div className="scene-actions">
        <VintageButton onClick={onBack}>Go Back</VintageButton>
      </div>
    </SceneShell>
  );
}
