
import { motion } from "framer-motion";

function MusicToggle({ isMuted, isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      className="music-toggle"
      onClick={onToggle}
      aria-label={isMuted ? "Unmute music" : "Mute music"}
      title={isMuted ? "Turn music on" : "Mute music"}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <i
        className={`bi ${
          isMuted || !isPlaying
            ? "bi-volume-mute"
            : "bi-volume-up"
        }`}
      ></i>
    </motion.button>
  );
}

export default MusicToggle;
