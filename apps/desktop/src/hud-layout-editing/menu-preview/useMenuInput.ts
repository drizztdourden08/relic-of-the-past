/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import type { HudMenuLayoutInput } from '@rotp/hud';
import { buildMenuData } from '@app/hud/menu-data';
import type { StageArgs } from './menu-preview.type';
import { sampleMenuGame } from './sample-menu-game';

const useMenuInput = ({ sample, words, preview }: Pick<StageArgs, 'sample' | 'words' | 'preview'>): HudMenuLayoutInput => {
  const { slots, dataScope, filledSlots, controls, view: size } = sample;
  const { sample: owned, mail, values } = preview;
  const t = useT();
  const text = useText();

  return useMemo(() => {
    const { language } = words;
    const built = buildMenuData(sampleMenuGame({ sample: owned, mail }, slots, controls.kind), { t, text, language });
    return {
      data: { ...built, numbers: { ...dataScope, ...built.numbers, ...values } }, size, words, filledSlots, controls,
    };
  }, [controls, dataScope, filledSlots, mail, owned, size, slots, t, text, values, words]);
};

export { useMenuInput };
