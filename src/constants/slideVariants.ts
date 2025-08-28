export const slideVariants = {
  enter: (direction: 'next' | 'prev') => ({
    x: direction === 'next' ? '100%' : '-100%',
    rotateY: direction === 'next' ? 60 : -60,
    rotateX: direction === 'next' ? 15 : -15,
    opacity: 0,
    scale: 0.7,
    filter: "blur(25px) brightness(0.2) saturate(2) hue-rotate(180deg)",
    z: -200,
    skewX: direction === 'next' ? 15 : -15,
  }),
  center: {
    x: 0,
    rotateY: 0,
    rotateX: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px) brightness(1) saturate(1) hue-rotate(0deg)",
    z: 0,
    skewX: 0,
  },
  exit: (direction: 'next' | 'prev') => ({
    x: direction === 'next' ? '-100%' : '100%',
    rotateY: direction === 'next' ? -60 : 60,
    rotateX: direction === 'next' ? -15 : 15,
    opacity: 0,
    scale: 0.7,
    filter: "blur(25px) brightness(0.2) saturate(2) hue-rotate(-180deg)",
    z: -200,
    skewX: direction === 'next' ? -15 : 15,
  }),
};

// Additional transition variants for different effects
export const glitchVariants = {
  initial: {
    opacity: 0,
    scaleX: 1,
    scaleY: 1,
  },
  animate: {
    opacity: [0, 1, 0.8, 1],
    scaleX: [1, 1.02, 0.98, 1],
    scaleY: [1, 0.98, 1.02, 1],
    transition: {
      duration: 0.3,
      times: [0, 0.3, 0.6, 1],
      ease: "easeInOut"
    }
  }
};

export const hologramVariants = {
  initial: {
    opacity: 0,
    background: "linear-gradient(45deg, transparent 0%, rgba(0, 212, 255, 0.1) 50%, transparent 100%)",
  },
  animate: {
    opacity: [0, 0.5, 0],
    background: [
      "linear-gradient(45deg, transparent 0%, rgba(0, 212, 255, 0.1) 50%, transparent 100%)",
      "linear-gradient(135deg, transparent 0%, rgba(100, 255, 218, 0.2) 50%, transparent 100%)",
      "linear-gradient(225deg, transparent 0%, rgba(187, 134, 252, 0.1) 50%, transparent 100%)",
    ],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "linear"
    }
  }
};