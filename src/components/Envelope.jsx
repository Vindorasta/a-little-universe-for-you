import { motion } from "framer-motion";

function Envelope({ isOpening, onOpen }) {
  return (
    <motion.div
      className="envelope-wrapper"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.button
        className={`envelope ${isOpening ? "is-opening" : ""}`}
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open your surprise"
        whileHover={!isOpening ? { scale: 1.03 } : {}}
        whileTap={!isOpening ? { scale: 0.97 } : {}}
      >
        <span className="envelope-back"></span>

        <span className="envelope-letter">
          <i className="bi bi-heart-fill"></i>
        </span>

        <span className="envelope-flap"></span>

        <span className="envelope-front"></span>
      </motion.button>

      <motion.p
        className="envelope-hint"
        animate={
          isOpening
            ? { opacity: 0 }
            : {
                opacity: [0.55, 1, 0.55],
              }
        }
        transition={
          isOpening
            ? { duration: 0.2 }
            : {
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        Click the envelope to open
      </motion.p>
    </motion.div>
  );
}

export default Envelope;