/* @layer shared-hud @kind logic */
import { WHOLE_INPUT } from '../../engine/with-parts/with-parts.constants';
import type { PartScope, Place } from './validate-parts.type';

const inputAt = ({ name, part, given, path, outer }: PartScope, input: string): Place | null => {
  if (Object.hasOwn(given, input)) {
    return { value: given[input] ?? null, path: `${path}.element.with.${input}`, scope: outer };
  }
  const { inputs = {} } = part;
  if (!Object.hasOwn(inputs, input)) return null;
  return { value: inputs[input]?.default ?? null, path: `layout.parts.${name}.inputs.${input}.default`, scope: null };
};

const settle = (place: Place): Place => {
  const { value, scope } = place;
  const input = typeof value === 'string' ? WHOLE_INPUT.exec(value)?.[1] : undefined;
  const given = scope && input ? inputAt(scope, input) : null;
  return given ? settle(given) : place;
};

export { settle };
