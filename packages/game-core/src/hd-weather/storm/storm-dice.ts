/* @layer bridge-wasm @kind logic */
const stormDice = (round: number, salt: number): number => {
  const wave = Math.sin(round * 127.1 + salt * 311.7) * 43758.5453;
  return wave - Math.floor(wave);
};

export { stormDice };
