/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { NO_MAP_PAGE } from '@rotp/hud';
import type { HudMenuLayoutInput } from '@rotp/hud';
import { buildMenuData } from '@app/hud/menu-data';
import type { StageArgs } from './menu-preview.type';
import { sampleMenuGame } from './sample-menu-game';

const useMenuInput = ({ sample, words, preview }: Pick<StageArgs, 'sample' | 'words' | 'preview'>): HudMenuLayoutInput => {
  const { slots, dataScope, filledSlots, controls, view: size, mapPage } = sample;
  const { sample: owned, mail, values } = preview;
  const t = useT();
  const text = useText();

  return useMemo(() => {
    const { language } = words;
    const built = buildMenuData(sampleMenuGame({ sample: owned, mail }, slots, controls.kind), { t, text, language });
    return {
      data: {
        lists: { ...built.lists, ...mapPage?.lists },
        numbers: { ...dataScope, ...built.numbers, ...NO_MAP_PAGE, ...mapPage?.numbers, ...values },
        texts: { ...built.texts, ...mapPage?.texts },
      },
      size, words, filledSlots, controls,
    };
  }, [controls, dataScope, filledSlots, mail, mapPage, owned, size, slots, t, text, values, words]);
};

export { useMenuInput };
