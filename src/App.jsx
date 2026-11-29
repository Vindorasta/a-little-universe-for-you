import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Envelope from "./components/Envelope";
import BirthdayGreeting from "./components/BirthdayGreeting";
import LoveLetter from "./components/LoveLetter";
import MemoryGallery from "./components/MemoryGallery";
import WishCards from "./components/WishCards";
import FinalSurprise from "./components/FinalSurprise";
import useBackgroundMusic from "./hooks/useBackgroundMusic";
import MusicToggle from "./components/MusicToggle";
import SceneNavigation from "./components/SceneNavigation";

function App() {
  const [scene, setScene] = useState(1);
const [highestScene, setHighestScene] = useState(1);

const goToScene = (nextScene) => {
  if (nextScene > highestScene) return;

  setScene(nextScene);
};

const continueToScene = (nextScene) => {
  setHighestScene((previous) => Math.max(previous, nextScene));
  setScene(nextScene);
};
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);

const openEnvelope = () => {
  startMusic();

  setIsEnvelopeOpening(true);

  setTimeout(() => {
    setHighestScene((previous) => Math.max(previous, 2));
    setScene(2);
    setIsEnvelopeOpening(false);
  }, 1200);
};

  const {
  startMusic,
  toggleMute,
  isMuted,
  isPlaying,
} = useBackgroundMusic();

  return (
    <main className="experience">
      <MusicToggle
  isMuted={isMuted}
  isPlaying={isPlaying}
  onToggle={toggleMute}
/>
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.section
            key="entrance"
            className="scene entrance-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
          >
            <div className="ambient-glow glow-one"></div>
            <div className="ambient-glow glow-two"></div>

            <div className="stars" aria-hidden="true">
              <span className="star star-1">✦</span>
              <span className="star star-2">·</span>
              <span className="star star-3">✦</span>
              <span className="star star-4">·</span>
              <span className="star star-5">✦</span>
              <span className="star star-6">·</span>
              <span className="star star-7">✦</span>
              <span className="star star-8">·</span>
            </div>

            <div className="entrance-content">
              <motion.p
                className="experience-label"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                A LITTLE UNIVERSE FOR YOU
              </motion.p>

              <Envelope
                isOpening={isEnvelopeOpening}
                onOpen={openEnvelope}
              />

              <motion.p
                className="entrance-message"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                A little something has been waiting for you...
              </motion.p>
            </div>
          </motion.section>
        )}

        {scene === 2 && (
          <BirthdayGreeting
            key="birthday"
            onContinue={() => continueToScene(3)}
          />
        )}

        {scene === 3 && (
  <LoveLetter
    key="letter"
    onContinue={() => continueToScene(4)}
  />
)}

{scene === 4 && (
  <MemoryGallery
    key="memories"
    onContinue={() => continueToScene(5)}
  />
)}

{scene === 5 && (
  <WishCards key="wishes" onContinue={() => continueToScene(6)} />
)}

{scene === 6 && (
  <FinalSurprise key="final-surprise" />
)}
      </AnimatePresence>
      {scene > 1 && (
  <SceneNavigation
    currentScene={scene}
    highestScene={highestScene}
    onNavigate={goToScene}
  />
)}
    </main>
  );
}

export default App;