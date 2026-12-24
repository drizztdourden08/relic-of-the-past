/* @layer shared-hud @kind logic */
import { fillInputs } from './fill-inputs';
import { outerMark } from './outer-mark';
import { readInputs } from './read-inputs';
import type { HudPart, HudPartSpec } from '../../types/hud-part';

const fillPart = (
  part: HudPart, own: HudPartSpec['with'], settle: (filled: unknown) => unknown,
): unknown => {
  const { inputs = {}, node } = part;
  const values = readInputs(part, own);
  if (!values) return null;
  const given = new Map([...values].map(([name, value]) => [
    name, own && Object.hasOwn(own, name) ? outerMark.add(value, inputs[name]?.kind === 'element') : value,
  ]));
  return outerMark.drop(settle(fillInputs(node, given)));
};

export { fillPart };
