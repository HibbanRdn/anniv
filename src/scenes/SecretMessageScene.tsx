import { useMemo, useState } from "react";
import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type SecretMessageSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function SecretMessageScene({ onBack, onProceed }: SecretMessageSceneProps) {
  const [heartClicks, setHeartClicks] = useState(0);
  const [secretInput, setSecretInput] = useState("");
  const unlocked = useMemo(
    () => heartClicks >= 5 || secretInput.trim().toLowerCase() === "ginda",
    [heartClicks, secretInput],
  );

  return (
    <SceneShell eyebrow="Secret message">
      <h1>
        Ada pesan kecil
        <span>yang agak disembunyiin</span>
      </h1>
      <button className="secret-heart" onClick={() => setHeartClicks((count) => count + 1)} type="button">
        ♥
      </button>
      <label className="secret-input">
        <span>Kata kecilnya: panggilan rumah kamu</span>
        <input
          value={secretInput}
          onChange={(event) => setSecretInput(event.target.value)}
          placeholder="ketik di sini"
        />
      </label>
      <div className={`secret-message ${unlocked ? "secret-message--open" : ""}`}>
        {unlocked
          ? "Di rumah kamu sering dipanggil buat banyak hal. Di sini, kamu nggak perlu jadi siapa-siapa dulu. Kamu cukup jadi Saffa. Jadi Ginda yang bisa capek, manja, ketawa random, dan tetap disayang."
          : "Klik hatinya beberapa kali, atau coba ingat satu nama yang sering dipanggil di rumah."}
      </div>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed} disabled={!unlocked}>
          {unlocked ? "Proceed" : "Buka dulu"}
        </VintageButton>
      </div>
    </SceneShell>
  );
}
