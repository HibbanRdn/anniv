import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type GindaSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function GindaScene({ onBack, onProceed }: GindaSceneProps) {
  return (
    <SceneShell eyebrow="Untuk Ginda">
      <h1>
        Ginda juga
        <span>boleh istirahat</span>
      </h1>
      <p className="scene-lead">
        Di rumah, kamu sering jadi kakak yang diandalkan. “Ginda, adek mau ini...”
        “Ginda, adek butuh itu...” Tapi kalau sama aku, kamu nggak harus kuat terus.
      </p>
      <div className="ginda-note">
        Kamu boleh manja, capek, random, rewel dikit, atau jadi bocil dulu.
        Tenang, aku tetap sayang. Mungkin malah makin gemas.
      </div>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
    </SceneShell>
  );
}
