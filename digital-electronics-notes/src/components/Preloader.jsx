import React from 'react';
import { motion } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const text = "WELCOME TO SAISHANKER'S MASTERPIECE";
  const words = text.split(" ");

  const containerVars = {
    initial: { opacity: 1 },
    exit: { 
      opacity: 0,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  const wordVars = {
    initial: { y: 20, opacity: 0 },
    animate: (i) => ({
      y: 0,
      opacity: 1,
      transition: { 
        delay: i * 0.15,
        duration: 0.5,
        ease: [0.6, 0.05, -0.01, 0.9]
      }
    })
  };

  const lineVars = {
    initial: { scaleX: 0 },
    animate: { 
      scaleX: 1,
      transition: { delay: 1, duration: 1, ease: "easeInOut" }
    }
  };

  return (
    <motion.div 
      className="preloader"
      variants={containerVars}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={(definition) => {
        if (definition === "exit") onComplete();
      }}
    >
      <div className="preloader-content">
        <div className="words-container">
          {words.map((word, i) => (
            <motion.span 
              key={i} 
              custom={i}
              variants={wordVars}
              className={word === "MASTERPIECE" ? "neon-text-cyan" : ""}
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </div>
        <motion.div 
          className="preloader-line"
          variants={lineVars}
        />
      </div>
    </motion.div>
  );
};

export default Preloader;
