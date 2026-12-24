/* @layer shared-hud @kind logic */
import type { HudFieldChoice } from './schema.type';

const choiceValues = <T extends string>(choices: readonly HudFieldChoice<T>[]): readonly T[] =>
  choices.map(({ value }) => value);

export { choiceValues };
