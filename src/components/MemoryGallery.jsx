import { useState } from "react";
import { motion } from "framer-motion";

import memories from "../data/memories";
import MemoryModal from "./MemoryModal";

function MemoryGallery({ onContinue }) {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <section className="memory-scene">
      <motion.div
        className="memory-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="memory-heading">
          
<p className="scene-eyebrow">
  THE GIRL BEHIND MY FAVORITE SMILE
</p>

<h2>
  A little gallery of
  <span>you.</span>
</h2>

<p className="memory-introduction">
  Ten little glimpses of you, each one a reminder
  of how beautiful it is that you exist.
</p>

        </div>

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <motion.button
              key={memory.id}
              type="button"
              className={`memory-card memory-card-${index + 1}`}
              onClick={() => setSelectedMemory(memory)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + index * 0.15,
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="memory-image-wrapper">
                <img
                  src={memory.image}
                  alt={memory.title}
                  loading="lazy"
                  decoding="async"
                  className="memory-image"
                />

                <div className="memory-image-overlay">
                  <i className="bi bi-arrows-fullscreen"></i>
                </div>
              </div>

              <div className="memory-card-info">
                <p className="memory-card-date">
                  {memory.date}
                </p>

                <h3>{memory.title}</h3>

                <p>{memory.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.button
          type="button"
          className="memory-continue-button"
          onClick={onContinue}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.9,
          }}
        >
          Continue
          <i className="bi bi-arrow-right"></i>
        </motion.button>
      </motion.div>

      <MemoryModal
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </section>
  );
}

export default MemoryGallery;