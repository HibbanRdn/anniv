import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type IntroStorySceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function IntroStoryScene({ onBack, onProceed }: IntroStorySceneProps) {
  return (
    <SceneShell eyebrow="Sebelum 365 hari">
      <h1>
        Cerita kita
        <span>nggak mulai kemarin</span>
      </h1>
      <p className="scene-lead">
        Kita udah kenal dari SMP kelas 8. Sudah lihat versi random, versi aneh,
        versi sok kalem, dan entah kenapa setelah semua itu kamu tetap jadi orang
        yang aku pilih.
      </p>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
    </SceneShell>
  );
}
