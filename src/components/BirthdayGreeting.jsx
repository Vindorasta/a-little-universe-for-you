import { motion } from "framer-motion";
import birthday from "../data/birthday";

function BirthdayGreeting({ onContinue }) {
  return (
    <motion.section
      className="birthday-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="birthday-content">
        <motion.div
          className="birthday-stars"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
        >
          <i className="bi bi-stars"></i>
        </motion.div>

        <motion.p
          className="birthday-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          December 1, 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Happy Birthday,
          <span>{birthday.nickname}</span>
        </motion.h1>

        <motion.p
          className="birthday-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {birthday.subtitle}
        </motion.p>

        <motion.p
          className="birthday-introduction"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25 }}
        >
          {birthday.introduction}
        </motion.p>

        <motion.button
          className="primary-button"
          onClick={onContinue}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Continue Our Journey
          <i className="bi bi-arrow-right"></i>
        </motion.button>
      </div>
    </motion.section>
  );
}

export default BirthdayGreeting;