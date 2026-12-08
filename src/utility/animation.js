export const slipeUp = (delay = 0) => {
  return {
    initial: {
      y: -50,
      opacity: 0,
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay,
      },
    },
  };
};

export const fadeInUp = (delay = 0) => {
  return {
    initial: {
      y: 30,
      opacity: 0,
    },
    whileInView: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay,
      },
    },
    viewport: { once: true, amount: 0.2 },
  };
};