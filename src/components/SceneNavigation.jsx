
import { motion } from "framer-motion";

const scenes = [
  "Welcome",
  "Birthday",
  "Letter",
  "Memories",
  "Wishes",
  "Final",
];

function SceneNavigation({ currentScene, highestScene, onNavigate }) {
  return (
    <nav className="scene-navigation" aria-label="Scene navigation">
      <div className="scene-navigation-dots">
        {scenes.map((name, index) => {
          const sceneNumber = index + 1;
          const isUnlocked = sceneNumber <= highestScene;
          const isActive = sceneNumber === currentScene;

          return (
            <motion.button
              key={name}
              type="button"
              className={`scene-dot ${isActive ? "active" : ""} ${
                isUnlocked ? "unlocked" : "locked"
              }`}
              onClick={() => {
                if (isUnlocked) onNavigate(sceneNumber);
              }}
              disabled={!isUnlocked}
              aria-label={`${name}, scene ${sceneNumber}`}
              aria-current={isActive ? "step" : undefined}
              title={name}
              whileHover={isUnlocked ? { scale: 1.2 } : {}}
              whileTap={isUnlocked ? { scale: 0.9 } : {}}
            >
              <span className="scene-dot-inner"></span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

export default SceneNavigation;
