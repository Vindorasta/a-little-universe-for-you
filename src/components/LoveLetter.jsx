import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import letter from "../data/letter";

function LoveLetter({ onContinue }) {
  const [isOpen, setIsOpen] = useState(false);

  const openLetter = () => {
    setIsOpen(true);
  };

  return (
    <section className="letter-scene">
      <div className="letter-background-glow"></div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="invitation"
            className="letter-invitation"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.8 }}
          >
            <div className="letter-icon">
              <i className="bi bi-envelope-heart"></i>
            </div>

            <p className="scene-eyebrow">A LETTER FOR YOU</p>

            <h2>
              There are some things
              <span>I'd like you to know.</span>
            </h2>

            <p className="letter-invitation-text">
              {letter.invitation}
            </p>

            <motion.button
              className="primary-button"
              onClick={openLetter}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Read My Letter
              <i className="bi bi-envelope-open"></i>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            className="letter-container"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <motion.div
              className="letter-paper"
              initial={{ rotateX: 70, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="letter-paper-inner">
                <div className="letter-header">
                  <i className="bi bi-stars"></i>
                </div>

                <article className="letter-content">
                  {letter.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.5 + index * 0.25,
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </article>

                <motion.p
                  className="letter-signature"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + letter.paragraphs.length * 0.25,
                  }}
                >
                  {letter.signature.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < letter.signature.split("\n").length - 1 && (
                        <br />
                      )}
                    </span>
                  ))}
                </motion.p>

                <div className="letter-footer">
                  <i className="bi bi-heart-fill"></i>
                </div>
              </div>
            </motion.div>

            <motion.button
              className="letter-continue-button"
              onClick={onContinue}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 1.4 + letter.paragraphs.length * 0.25,
              }}
            >
              Continue
              <i className="bi bi-arrow-right"></i>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default LoveLetter;