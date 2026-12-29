/* @layer renderer-components @kind hook */
import { useEffect, useMemo } from 'react';
import type { SavesPicture } from '@rotp/stream-views';
import { useShownSavesStore } from '@app/stores/shown-saves-store';
import { NO_HINTS, SLOT_COUNT } from '../SaveStateOverlay.constants';
import type { ShownSaves, ShownSavesParams } from '../SaveStateOverlay.type';

const useShownSaves = (params: ShownSavesParams): ShownSaves => {
  const { slots, visible, animating, busy, highlightedSlot, holdProgress, hints = NO_HINTS } = params;
  const bySlot = useMemo(
    () => Array.from({ length: SLOT_COUNT }, (_, slot) => slots.find((info) => info.slot === slot)),
    [slots],
  );
  const pictures = useMemo(() => bySlot.map((info) => info?.screenshotUrl ?? null), [bySlot]);
  const shown = useMemo<SavesPicture | null>(() => {
    if (!visible) return null;
    const times = bySlot.map((info) => info?.timestamp ?? 0);
    return { animating, busy, highlightedSlot, holdProgress, hints, times };
  }, [visible, bySlot, animating, busy, highlightedSlot, holdProgress, hints]);

  useEffect(() => useShownSavesStore.setState({ shown, pictures }), [shown, pictures]);
  useEffect(() => () => useShownSavesStore.setState({ shown: null, pictures: [] }), []);

  return { shown, pictures };
};

export { useShownSaves };
