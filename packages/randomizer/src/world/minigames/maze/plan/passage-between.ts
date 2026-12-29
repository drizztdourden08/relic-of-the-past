/* @layer shared-game @kind logic */
const passageBetween = (cell: number, next: number): number => (cell + next) / 2;

export { passageBetween };
