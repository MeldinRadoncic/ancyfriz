import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { motion as motionTokens } from '../../styles/styles';

// Fades and lifts its children into view once. Only opacity and transform are animated.
// MotionConfig with reducedMotion="user" turns movement off for users who ask for less motion.
const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: motionTokens.revealOffset }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: motionTokens.revealMargin }}
    transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease, delay }}
  >
    {children}
  </motion.div>
);

export const ReducedMotionProvider = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default Reveal;
