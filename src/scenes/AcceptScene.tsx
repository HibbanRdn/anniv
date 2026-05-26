import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type AcceptSceneProps = {
  onProceed: () => void;
};

export function AcceptScene({ onProceed }: AcceptSceneProps) {
  return (
    <SceneShell eyebrow="Good choice">
      <div className="tiny-heart" aria-hidden="true" />
      <h1>
        Yaaay,
        <span>thank youu</span>
      </h1>
      <p className="scene-lead">
        Oke, karena kamu sudah memilih dengan benar, mari kita buka satu-satu cerita kecil
        yang aku simpan.
      </p>
      <div className="scene-actions">
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
    </SceneShell>
  );
}
