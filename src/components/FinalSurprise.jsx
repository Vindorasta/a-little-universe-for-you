
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import birthday from "../data/birthday";

function FinalSurprise() {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <section className="final-scene">
      <div className="final-glow final-glow-one"></div>
      <div className="final-glow final-glow-two"></div>

      <div className="final-stars" aria-hidden="true">
        <span>✦</span>
        <span>·</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
      </div>

      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="invitation"
            className="final-invitation"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="final-icon"
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <i className="bi bi-gift"></i>
            </motion.div>

            <p className="scene-eyebrow">
              ONE LAST THING
            </p>

            <h2>
              Before you go,
              <span>there's one more thing.</span>
            </h2>

            <p className="final-description">
              I saved one last little surprise
              just for you.
            </p>

            <motion.button
              type="button"
              className="final-reveal-button"
              onClick={() => setIsRevealed(true)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Reveal My Surprise
              <i className="bi bi-stars"></i>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            className="final-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="final-heart"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{
                opacity: 1,
                scale: [0.2, 1.2, 1],
              }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <i className="bi bi-heart-fill"></i>
            </motion.div>

            <motion.p
              className="scene-eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              WITH ALL MY LOVE
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              You are my
              <span>favorite part of this universe.</span>
            </motion.h2>

<motion.div
  className="final-videos"
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.3, duration: 1 }}
>
  <div className="final-video-card">
    <p className="final-video-label">
      A LITTLE MESSAGE FOR YOU
    </p>

    <video
      className="final-video"
      controls
      preload="metadata"
      playsInline
    >
      <source
        src={`${import.meta.env.BASE_URL}videos/birthday-message.mp4`}
        type="video/mp4"
      />
      Your browser does not support the video element.
    </video>
  </div>

  <div className="final-video-card">
    <p className="final-video-label">
      A SONG, JUST FOR YOU
    </p>

    <video
      className="final-video"
      controls
      preload="metadata"
      playsInline
    >
      <source
        src={`${import.meta.env.BASE_URL}videos/a-song-for-you.mp4`}
        type="video/mp4"
      />
      Your browser does not support the video element.
    </video>
  </div>
</motion.div>

            <motion.p
              className="final-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1 }}
            >
              {birthday.finalMessage}
            </motion.p>

            <motion.div
              className="final-divider"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 2, duration: 1 }}
            />

            <motion.p
              className="final-signature"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4, duration: 1 }}
            >
              Made with all my love, just for you.
              <span>♡</span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default FinalSurprise;
