import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function MemoryModal({ memory, onClose }) {
  useEffect(() => {
    if (!memory) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [memory, onClose]);

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          className="memory-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="memory-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="memory-modal-close"
              type="button"
              onClick={onClose}
              aria-label="Close memory"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            <div className="memory-modal-image-wrapper">
              <img
                src={memory.image}
                alt={memory.title}
                decoding="async"
                className="memory-modal-image"
              />
            </div>

            <div className="memory-modal-content">
              <p className="memory-modal-date">
                {memory.date}
                {memory.location && ` · ${memory.location}`}
              </p>

              <h3>{memory.title}</h3>

              <p className="memory-modal-caption">
                {memory.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MemoryModal;