/* @layer renderer-lib @kind constants */
const STRAIGHT = 1;
const DIAGONAL = Math.SQRT2;
const KNIGHT = Math.sqrt(5);

const DEPTH_STEPS: readonly (readonly [number, number, number])[] = [
  [-1, 0, STRAIGHT], [0, -1, STRAIGHT], [-1, -1, DIAGONAL], [1, -1, DIAGONAL],
  [-2, -1, KNIGHT], [2, -1, KNIGHT], [-1, -2, KNIGHT], [1, -2, KNIGHT],
];

export { DEPTH_STEPS };
