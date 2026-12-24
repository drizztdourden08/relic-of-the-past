/* @layer renderer-components @kind logic */
import { INPUT_MARK } from './part-edits.constants';
import { marksIn } from './marks-in';
import type { HudPart, HudPartSpec } from '@rotp/hud';

const copiedInputs = (tree: unknown, from: HudPart | null): Pick<HudPart, 'inputs'> & Pick<HudPartSpec, 'with'> => {
  const known = from?.inputs ?? {};
  const names = marksIn(tree).filter((name) => Object.hasOwn(known, name));
  if (names.length === 0) return {};
  return {
    inputs: Object.fromEntries(Object.entries(known).filter(([name]) => names.includes(name))),
    with: Object.fromEntries(names.map((name) => [name, `${INPUT_MARK}${name}`])),
  };
};

export { copiedInputs };
