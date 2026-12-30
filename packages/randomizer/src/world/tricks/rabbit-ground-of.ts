/* @layer shared-game @kind logic */
import type { SeedParts } from '../seed-parts.type';
import type { RabbitGround } from './rabbit-ground.type';

const rabbitGroundOf = ({ enemyNumbers, flying }: Pick<SeedParts, 'enemyNumbers' | 'flying'>): RabbitGround => ({
  canDie: enemyNumbers === undefined || Object.values(enemyNumbers.harm).every((percent) => percent > 0),
  landsByBird: flying !== undefined && (flying.rabbitCalls || (flying.bothWorlds && !flying.needsPearl)),
});

export { rabbitGroundOf };
