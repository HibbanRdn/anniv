import { useEffect, useRef, useState } from "react";
import { SceneShell } from "../components/SceneShell";
import { VintageButton } from "../components/VintageButton";

type SongSceneProps = {
  onBack: () => void;
  onProceed: () => void;
};

const songSrc = "/audio/bruno-major-nothing.mp3";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

export function SongScene({ onBack, onProceed }: SongSceneProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return undefined;
    }

    const syncTime = () => setCurrentTime(audio.currentTime);
    const syncDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", syncTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", syncTime);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const progress = duration ? Math.min((currentTime / duration) * 100, 100) : 0;

  const togglePlayback = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      await audio.play();
      setIsPlaying(true);
      return;
    }

    audio.pause();
    setIsPlaying(false);
  };

  return (
    <SceneShell eyebrow="A song just for you">
      <div className="song-player">
        <audio ref={audioRef} src={songSrc} preload="metadata" />
        <div className={`song-player__disc ${isPlaying ? "song-player__disc--playing" : ""}`} aria-hidden="true" />
        <div className="song-player__meta">
          <p>Satu lagu buat kamu</p>
          <strong>Nothing — Bruno Major</strong>
          <span>
            Nggak heboh, nggak maksa romantis, tapi hangatnya pas.
          </span>
          <div className="song-player__progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>
            {formatTime(currentTime)} / {formatTime(duration)}
          </small>
        </div>
        <button className="song-player__play" onClick={togglePlayback} type="button">
          {isPlaying ? "pause" : "play"}
        </button>
      </div>
      <p className="scene-lead">
        Aku pilih lagu ini karena vibes-nya sederhana dan hangat. Mirip kayak kita kalau
        lagi bareng: nggak harus ngapa-ngapain yang wah, yang penting ada kamu.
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
