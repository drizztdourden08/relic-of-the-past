/* @layer bridge-wasm @kind logic */
const createClock = () => {
  let start = performance.now();
  let isOwn = true;

  return {
    now: (): number => Math.round(performance.now() - start),
    follow: (told: number): void => {
      const from = performance.now() - told;
      start = isOwn ? from : Math.min(start, from);
      isOwn = false;
    },
    forget: (): void => {
      start = performance.now();
      isOwn = true;
    },
  };
};

export { createClock };
