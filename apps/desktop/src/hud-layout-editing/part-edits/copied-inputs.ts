/* @layer renderer-components @kind logic */
import { INPUT_MARK } from './part-edits.constants';
import { marksIn } from './marks-in';
import { namesElement } from './names-element';
import type { HudPart, HudPartInput, HudPartSpec } from '@rotp/hud';

const copied = (tree: unknown, input: HudPartInput): HudPartInput => {
  const { kind, default: standard } = input;
  return kind !== 'element' || standard === null || namesElement(tree, standard) ? input : { kind };
};

const copiedInputs = (tree: unknown, from: HudPart | null): Pick<HudPart, 'inputs'> & Pick<HudPartSpec, 'with'> => {
  const known = from?.inputs ?? {};
  const names = marksIn(tree).filter((name) => Object.hasOwn(known, name));
  if (names.length === 0) return {};
  return {
    inputs: Object.fromEntries(Object.entries(known)
      .filter(([name]) => names.includes(name))
      .map(([name, input]) => [name, copied(tree, input)])),
    with: Object.fromEntries(names.map((name) => [name, `${INPUT_MARK}${name}`])),
  };
};

export { copiedInputs };
