import { useState } from "react";
import { SceneShell } from "../components/SceneShell";
import { Envelope } from "../components/Envelope";
import { VintageButton } from "../components/VintageButton";

type EnvelopeSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function EnvelopeScene({ onBack, onProceed }: EnvelopeSceneProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SceneShell eyebrow="Ada surat">
      <h1>
        Buka amplopnya
        <span>pelan-pelan</span>
      </h1>
      <Envelope isOpen={isOpen} onOpen={() => setIsOpen(true)} />
      <p className="scene-lead">
        Isinya bukan tugas, bukan tagihan, dan bukan aku minta maaf karena gangguin kamu.
        Ini surat beneran.
      </p>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed} disabled={!isOpen}>
          {isOpen ? "Open letter" : "Klik amplop dulu"}
        </VintageButton>
      </div>
    </SceneShell>
  );
}
