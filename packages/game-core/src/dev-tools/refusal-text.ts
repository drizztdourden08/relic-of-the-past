/* @layer bridge-wasm @kind logic */
import type { Point } from './dev-tools.type';

const refusalText = {
  noSpot: 'no valid position was found near it',
  outside: 'x and y are outside the screen',
  nearest: (at: Point, world: Point): string =>
    `the nearest valid position is x ${at.x}, y ${at.y} px of its screen (world ${world.x}, ${world.y})`,
  blocked: (reason: string | null, where: string): string =>
    `Link cannot stand there (${reason ?? 'blocked'}): ${where}; pass that position, or pass force to place him anyway`,
};

export { refusalText };
