import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";
import { anniversary } from "../data/scenes";

type AnniversaryHeroSceneProps = {
  onProceed: () => void;
};

export function AnniversaryHeroScene({ onProceed }: AnniversaryHeroSceneProps) {
  return (
    <SceneShell eyebrow="1st anniversary">
      <p className="date-range">
        {anniversary.startDate} — {anniversary.endDate}
      </p>
      <h1>
        {anniversary.headline}
        <span>bareng kamu</span>
      </h1>
      <p className="scene-lead">
        {anniversary.theme} Dari SMP udah tahu anehnya masing-masing, sekarang malah
        jadi sayang beneran.
      </p>
      <div className="scene-actions">
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
    </SceneShell>
  );
}
