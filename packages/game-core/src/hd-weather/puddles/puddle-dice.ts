/* @layer bridge-wasm @kind logic */
const fract = (value: number): number => value - Math.floor(value);

const puddleDice = (x: number, y: number): number => {
  const across = fract(x * 0.1031), down = fract(y * 0.1031);
  const mixed = across * (down + 33.33) + down * (across + 33.33) + across * (across + 33.33);
  return fract((across + down + mixed * 2) * (across + mixed));
};

export { puddleDice };
