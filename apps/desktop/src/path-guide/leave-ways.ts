/* @layer renderer-lib @kind logic */
import type { DrawnWay } from './path-guide.type';

const leaveWays = (ways: readonly DrawnWay[]): DrawnWay[] => ways.map((way) => (way.isLeaving ? way : { ...way, isLeaving: true }));

export { leaveWays };
