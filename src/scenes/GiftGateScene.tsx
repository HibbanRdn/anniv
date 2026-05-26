import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type GiftGateSceneProps = {
  onAccept: () => void;
  onDecline: () => void;
};

export function GiftGateScene({ onAccept, onDecline }: GiftGateSceneProps) {
  return (
    <SceneShell eyebrow="Special gift">
      <div className="gift-stack" aria-hidden="true">
        <div className="mini-polaroid mini-polaroid--one" />
        <div className="mini-polaroid mini-polaroid--two" />
        <div className="mini-polaroid mini-polaroid--three" />
      </div>
      <h1>
        Hadiah kecil
        <span>buat Saffa</span>
      </h1>
      <p className="scene-lead">
        Dibukanya pelan-pelan ya. Website ini kecil, tapi bikinnya sambil mikirin kamu.
        Jadi tolong dihargai, jangan cuma bilang “lucu” doang.
      </p>
      <div className="scene-actions">
        <VintageButton onClick={onAccept}>Accept</VintageButton>
        <VintageButton variant="danger" onClick={onDecline}>
          Decline
        </VintageButton>
      </div>
    </SceneShell>
  );
}
