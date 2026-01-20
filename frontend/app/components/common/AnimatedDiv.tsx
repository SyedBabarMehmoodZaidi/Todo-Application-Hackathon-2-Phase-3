'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface AnimatedDivProps {
  children: React.ReactNode;
  animationType?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideInFromLeft' | 'slideInFromRight' | 'scaleIn' | 'pulse';
  className?: string;
  delay?: number;
  duration?: number;
}

const getAnimationVariants = (animationType: string, delay: number = 0, duration: number = 0.3) => {
  const variantsMap: Record<string, any> = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { delay, duration } },
      exit: { opacity: 0 },
    },
    slideUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0, transition: { delay, duration } },
      exit: { opacity: 0, y: 20 },
    },
    slideDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0, transition: { delay, duration } },
      exit: { opacity: 0, y: -20 },
    },
    slideInFromLeft: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0, transition: { delay, duration } },
      exit: { opacity: 0, x: -20 },
    },
    slideInFromRight: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0, transition: { delay, duration } },
      exit: { opacity: 0, x: 20 },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1, transition: { delay, duration } },
      exit: { opacity: 0, scale: 0.95 },
    },
    pulse: {
      animate: {
        scale: [1, 1.05, 1],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    }
  };

  return variantsMap[animationType] || variantsMap['fadeIn'];
};

const AnimatedDiv = ({
  children,
  animationType = 'fadeIn',
  className = '',
  delay = 0,
  duration = 0.3
}: AnimatedDivProps) => {
  const variants = getAnimationVariants(animationType, delay, duration);

  // For pulse animation, we don't need initial/animate/exit pattern
  if (animationType === 'pulse') {
    return (
      <motion.div
        animate={variants.animate}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export { AnimatedDiv };