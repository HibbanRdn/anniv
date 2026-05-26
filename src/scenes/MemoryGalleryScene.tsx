import { useState } from "react";
import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";
import { PolaroidCard } from "../components/PolaroidCard";
import { MemoryModal } from "../components/MemoryModal";
import { memories } from "../data/memories";
import type { Memory } from "../types/memory";

type MemoryGallerySceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

export function MemoryGalleryScene({ onBack, onProceed }: MemoryGallerySceneProps) {
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const activeIndex = activeMemory
    ? memories.findIndex((memory) => memory.id === activeMemory.id)
    : -1;

  const openMemory = (memory: Memory) => setActiveMemory(memory);
  const closeMemory = () => setActiveMemory(null);
  const showNext = () => {
    const nextIndex = activeIndex >= 0 ? (activeIndex + 1) % memories.length : 0;
    setActiveMemory(memories[nextIndex]);
  };
  const showPrevious = () => {
    const previousIndex =
      activeIndex >= 0 ? (activeIndex - 1 + memories.length) % memories.length : 0;
    setActiveMemory(memories[previousIndex]);
  };

  return (
    <SceneShell eyebrow="Our memories together" className="scene-shell--wide">
      <h1>
        11 momen
        <span>yang aku simpan</span>
      </h1>
      <p className="scene-lead">
        Beberapa fotonya rapi, beberapa random, beberapa agak absurd. Tapi semuanya
        punya tempat sendiri.
      </p>
      <div className="memory-grid">
        {memories.map((memory, index) => (
          <PolaroidCard key={memory.id} memory={memory} index={index} onOpen={openMemory} />
        ))}
      </div>
      <div className="scene-actions">
        <VintageButton variant="secondary" onClick={onBack}>
          Go Back
        </VintageButton>
        <VintageButton onClick={onProceed}>Proceed</VintageButton>
      </div>
      <MemoryModal
        memory={activeMemory}
        total={memories.length}
        currentIndex={activeIndex}
        onClose={closeMemory}
        onNext={showNext}
        onPrevious={showPrevious}
      />
    </SceneShell>
  );
}
