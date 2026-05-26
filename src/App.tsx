import { AnimatePresence } from "motion/react";
import { useMemo, useState } from "react";
import "./App.css";
import { SoftGlowBackground } from "./components/SoftGlowBackground";
import { mainSceneOrder } from "./data/scenes";
import { AcceptScene } from "./scenes/AcceptScene";
import { AnniversaryHeroScene } from "./scenes/AnniversaryHeroScene";
import { ClosingScene } from "./scenes/ClosingScene";
import { DeclineScene } from "./scenes/DeclineScene";
import { EnvelopeScene } from "./scenes/EnvelopeScene";
import { GiftGateScene } from "./scenes/GiftGateScene";
import { GindaScene } from "./scenes/GindaScene";
import { HeartChoiceScene } from "./scenes/HeartChoiceScene";
import { IntroStoryScene } from "./scenes/IntroStoryScene";
import { LoveLetterScene } from "./scenes/LoveLetterScene";
import { MemoryGalleryScene } from "./scenes/MemoryGalleryScene";
import { SecretMessageScene } from "./scenes/SecretMessageScene";
import { SongScene } from "./scenes/SongScene";
import type { SceneId } from "./types/scene";

function App() {
  const [sceneId, setSceneId] = useState<SceneId>("gift-gate");

  const currentIndex = useMemo(() => mainSceneOrder.indexOf(sceneId), [sceneId]);
  const progressIndex = currentIndex >= 0 ? currentIndex : 0;

  const goToNext = () => {
    const nextScene = mainSceneOrder[Math.min(progressIndex + 1, mainSceneOrder.length - 1)];
    setSceneId(nextScene);
  };

  const goToPrevious = () => {
    const previousScene = mainSceneOrder[Math.max(progressIndex - 1, 0)];
    setSceneId(previousScene);
  };

  const renderScene = () => {
    switch (sceneId) {
      case "gift-gate":
        return (
          <GiftGateScene
            onAccept={() => setSceneId("accept")}
            onDecline={() => setSceneId("decline")}
          />
        );
      case "decline":
        return <DeclineScene onBack={() => setSceneId("gift-gate")} />;
      case "accept":
        return <AcceptScene onProceed={goToNext} />;
      case "anniversary-hero":
        return <AnniversaryHeroScene onProceed={goToNext} />;
      case "intro-story":
        return <IntroStoryScene onBack={goToPrevious} onProceed={goToNext} />;
      case "ginda":
        return <GindaScene onBack={goToPrevious} onProceed={goToNext} />;
      case "heart-choice":
        return <HeartChoiceScene onBack={goToPrevious} onProceed={goToNext} />;
      case "memory-gallery":
        return <MemoryGalleryScene onBack={goToPrevious} onProceed={goToNext} />;
      case "song":
        return <SongScene onBack={goToPrevious} onProceed={goToNext} />;
      case "envelope":
        return <EnvelopeScene onBack={goToPrevious} onProceed={goToNext} />;
      case "love-letter":
        return <LoveLetterScene onBack={goToPrevious} onProceed={goToNext} />;
      case "secret-message":
        return <SecretMessageScene onBack={goToPrevious} onProceed={goToNext} />;
      case "closing":
        return <ClosingScene onRestart={() => setSceneId("gift-gate")} />;
      default:
        return null;
    }
  };

  return (
    <main className="app">
      <SoftGlowBackground />
      <div className="scene-frame">
        <div className="scene-progress" aria-label="Progress cerita">
          {mainSceneOrder.map((scene, index) => (
            <span
              className={index <= progressIndex ? "scene-progress__dot is-active" : "scene-progress__dot"}
              key={scene}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">{renderScene()}</AnimatePresence>
      </div>
    </main>
  );
}

export default App;
