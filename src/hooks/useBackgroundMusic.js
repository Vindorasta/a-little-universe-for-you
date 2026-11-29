
import { useEffect, useRef, useState } from "react";

function useBackgroundMusic() {
  const audioRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(
      `${import.meta.env.BASE_URL}audio/background-music.mp3`
    );

    audio.loop = true;
    audio.volume = 0.25;
    audio.muted = isMuted;

    audio.addEventListener("playing", () => {
      setIsPlaying(true);
    });

    audio.addEventListener("pause", () => {
      setIsPlaying(false);
    });

    audio.addEventListener("error", () => {
      setIsPlaying(false);
      console.warn("Background music could not be loaded.");
    });

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      await audio.play();
    } catch (error) {
      console.warn("Background music could not start:", error);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;

    setIsMuted(nextMuted);

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  return {
    startMusic,
    toggleMute,
    isMuted,
    isPlaying,
  };
}

export default useBackgroundMusic;
