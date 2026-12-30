/* @layer bridge-wasm @kind logic */
const toward = (value: number, goal: number, step: number): number => (value < goal ? Math.min(goal, value + step) : Math.max(goal, value - step));

export { toward };
