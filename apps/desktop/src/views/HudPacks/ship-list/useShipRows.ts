/* @layer renderer-components @kind hook */
import { useDeferredValue, useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { checkShippable } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { useSayWords } from '@app/hud-layout-editing/words-text';
import { shipRows } from './ship-rows';
import type { ShipRow } from './ship-list.type';

const useShipRows = (current: HudLayout): readonly ShipRow[] => {
  const t = useT();
  const text = useText();
  const say = useSayWords();
  const layout = useDeferredValue(current);
  const problems = useMemo(() => checkShippable(layout), [layout]);
  return useMemo(() => shipRows(problems, { layout, t, text, say }), [layout, problems, say, t, text]);
};

export { useShipRows };
