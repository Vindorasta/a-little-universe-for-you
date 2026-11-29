
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import wishes from "../data/wishes";

function WishCards({ onContinue }) {
  const [openedCards, setOpenedCards] = useState([]);

  const toggleCard = (id) => {
    setOpenedCards((previous) =>
      previous.includes(id)
        ? previous.filter((cardId) => cardId !== id)
        : [...previous, id]
    );
  };

  const allCardsOpened = openedCards.length === wishes.length;

  return (
    <section className="wishes-scene">
      <div className="wishes-background-glow glow-left"></div>
      <div className="wishes-background-glow glow-right"></div>

      <motion.div
        className="wishes-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        <header className="wishes-heading">
          <p className="scene-eyebrow">A FEW THINGS I WISH FOR YOU</p>

<h2>
  Little wishes,
  <span>for the girl I adore.</span>
</h2>

<p>
  Five little wishes for the days ahead.
  Open them one by one.
</p>
        </header>

        <div className="wishes-grid">
          {wishes.map((wish, index) => {
            const isOpened = openedCards.includes(wish.id);

            return (
              <motion.button
                key={wish.id}
                type="button"
                className={`wish-card ${isOpened ? "is-opened" : ""}`}
                onClick={() => toggleCard(wish.id)}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                aria-expanded={isOpened}
              >
                <AnimatePresence mode="wait">
                  {!isOpened ? (
                    <motion.div
                      key="closed"
                      className="wish-card-closed"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="wish-card-number">
                        0{wish.id}
                      </span>

                      <span className="wish-card-icon">
                        <i className="bi bi-stars"></i>
                      </span>

                      <span className="wish-card-title">
                        {wish.title}
                      </span>

                      <span className="wish-card-hint">
                        Tap to reveal
                        <i className="bi bi-arrow-up-right"></i>
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="opened"
                      className="wish-card-opened"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.35 }}
                    >
                      <span className="wish-card-icon">
                        <i className="bi bi-heart-fill"></i>
                      </span>

                      <span className="wish-card-title">
                        {wish.title}
                      </span>

                      <span className="wish-card-message">
                        {wish.message}
                      </span>

                      <span className="wish-card-hint">
                        Tap to close
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <motion.p
          className="wishes-progress"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {allCardsOpened
            ? "All five wishes, just for you ♡"
            : `${openedCards.length} of ${wishes.length} wishes discovered`}
        </motion.p>

        <motion.button
          type="button"
          className="wishes-continue-button"
          onClick={onContinue}
          disabled={!allCardsOpened}
          animate={{
            opacity: allCardsOpened ? 1 : 0.4,
          }}
          whileHover={allCardsOpened ? { y: -3 } : {}}
          whileTap={allCardsOpened ? { scale: 0.97 } : {}}
        >
          One Last Surprise
          <i className="bi bi-arrow-right"></i>
        </motion.button>
      </motion.div>
    </section>
  );
}

export default WishCards;
