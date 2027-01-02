/* @layer packages @kind logic */
import type { ModPerson } from './mod-person.type';
import { DROPS, ENEMY_KINDS, HARM_CLASSES, WAYS_IN_FILE } from './mod-people.constants';

const enemyBytes = (enemy: ModPerson['enemy']): number[] =>
  (enemy === undefined ? [0, 1, HARM_CLASSES.none, 0, 0, 0] : [ENEMY_KINDS[enemy.moves], enemy.health, HARM_CLASSES[enemy.harm], enemy.speed, DROPS.indexOf(enemy.drops), 0]);

const packPeople = (people: readonly { person: ModPerson; line: number }[]): Uint8Array =>
  Uint8Array.from(people.flatMap(({ person: { height, turns, frames, pace, enemy }, line }) =>
    [line & 0xff, line >> 8, height, turns ? WAYS_IN_FILE.length : 1, frames, pace, ...enemyBytes(enemy)]));

export { packPeople };
