/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { HudMenuLayoutInput } from '@rotp/hud';
import { focusRoot } from '../layout-roots';
import { MENU_ROOT, QUICK_ROOT } from '../menu-preview';
import type { StageArgs } from '../menu-preview';
import type { StageProbe } from './hidden-part.type';
import { opensInHud } from './opens-in-hud';
import { opensInMenu } from './opens-in-menu';

const useStageProbe = (
  { root: { key }, sample, words }: Pick<StageArgs, 'root' | 'sample' | 'words'>, input: HudMenuLayoutInput,
): StageProbe => useMemo(() => {
  const { data } = input;
  if (key.startsWith(MENU_ROOT) || key.startsWith(QUICK_ROOT)) {
    return {
      numbers: data.numbers,
      isOpen: (layout, spot, values) => (
        opensInMenu(layout, key, { ...input, data: { ...data, numbers: { ...data.numbers, ...values } } }, spot)
      ),
    };
  }
  return {
    numbers: sample.dataScope,
    isOpen: (layout, { element }, values) => (
      opensInHud(focusRoot(layout, key), { ...sample, dataScope: { ...sample.dataScope, ...values } }, words, element)
    ),
  };
}, [input, key, sample, words]);

export { useStageProbe };
