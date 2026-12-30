/* @layer renderer-components @kind logic */
import type { EntityLight } from '@rotp/game-core';
import { getSpriteTarget } from '@rotp/game-data';
import { spriteName } from '@app/game/record-text';

const entityChoices = (lights: readonly EntityLight[]): { value: string; label: string }[] =>
  [...new Set(lights.map(({ target }) => target))].map((value) => {
    const target = getSpriteTarget(value);
    return { value, label: target ? spriteName(target) : value };
  }).sort((one, other) => one.label.localeCompare(other.label));

export { entityChoices };
