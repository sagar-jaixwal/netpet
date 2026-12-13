export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerChildren = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.25,
} as const;

export const motionTransition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1] as const,
};
