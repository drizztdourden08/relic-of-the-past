/* @layer renderer-app @kind logic */
const TAPS = 32;

const PHASES = 256;

const WINDOW_SHAPE = 8;

const BESSEL_TERMS = 24;

const bessel = (x) => {
  let term = 1;
  let sum = 1;
  for (let n = 1; n < BESSEL_TERMS; n += 1) {
    term *= (x / (2 * n)) ** 2;
    sum += term;
  }
  return sum;
};

const sinc = (x) => (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));

const weightAt = (x) => {
  const edge = 1 - (x / (TAPS / 2)) ** 2;
  return edge <= 0 ? 0 : (sinc(x) * bessel(WINDOW_SHAPE * Math.sqrt(edge))) / bessel(WINDOW_SHAPE);
};

const createSoundKernel = () => {
  const kernel = new Float32Array((PHASES + 1) * TAPS);
  for (let phase = 0; phase <= PHASES; phase += 1) {
    const weights = Array.from({ length: TAPS }, (_, tap) => weightAt(tap - (TAPS / 2 - 1) - phase / PHASES));
    const sum = weights.reduce((total, weight) => total + weight, 0);
    kernel.set(weights.map((weight) => weight / sum), phase * TAPS);
  }
  return kernel;
};

export { createSoundKernel, PHASES, TAPS };
