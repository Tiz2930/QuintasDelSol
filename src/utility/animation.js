export const slideUp = (delay = 0) => ({
  initial: {
    y: 24,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      delay,
      ease: "easeOut",
    },
  },
});

export const fadeInUp = (delay = 0) => ({
  initial: {
    y: 20,
    opacity: 0,
  },
  whileInView: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      delay,
      ease: "easeOut",
    },
  },
  viewport: { once: true, amount: "some" },
});

export const slipeUp = slideUp;