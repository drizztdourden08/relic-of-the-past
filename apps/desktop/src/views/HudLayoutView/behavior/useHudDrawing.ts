/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudDataScope } from '@rotp/hud';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { usePadBindings } from '@app/hud/touch-pad-place';
import { useHudWords } from '@app/hooks/useHudWords';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { hourNow } from './hour-now';
import { useCountdownContent } from './useCountdownContent';
import { useDayClock } from './useDayClock';
import { useGoalScope } from './useGoalScope';
import { useHeldArms } from './useHeldArms';
import { useMinimap } from './useMinimap';
import { useOwnedScope } from './useOwnedScope';
import { useSlotContent } from './useSlotContent';
import { useVitalsContent } from './useVitalsContent';
import type { HudDrawing } from '../HudLayoutView.type';

const useHudDrawing = (scale: number, glyphPack: string = AUTO_PACK_ID): HudDrawing => {
  const { slots, glyph, dpad, controller, controls, filledSlots, signature, scope: held } = useSlotContent(glyphPack);
  const { vitals, hearts, spritesBase } = useVitalsContent(scale);
  const { countdown, source } = useCountdownContent();
  const streamer = useHudSettingsStore((s) => s.streamer);
  const buttonSize = useHudSettingsStore((s) => s.buttonSize);
  const owned = useOwnedScope();
  const goal = useGoalScope();
  const clock = useDayClock();
  const plainWords = useHudWords();
  const { scope: mapScope, around, placeName } = useMinimap();
  const words = useMemo(() => ({ ...plainWords, texts: { place_name: placeName } }), [placeName, plainWords]);
  const dpadHeld = useHeldArms(usePadBindings());

  const slotCount = Object.keys(slots).length;
  const dataScope = useMemo(
    () => ({
      ...hudDataScope(vitals, slotCount, source, streamer), ...clock, ...mapScope, ...owned, ...goal, ...held, dpad_held: dpadHeld, button_size: buttonSize,
    }),
    [buttonSize, clock, dpadHeld, goal, held, mapScope, owned, slotCount, source, streamer, vitals],
  );
  const ctx = useMemo(
    () => ({ hearts, filledSlots, controls, scope: dataScope, words }),
    [controls, dataScope, filledSlots, hearts, words],
  );
  const content = useMemo(
    () => ({ vitals, slots, glyph, dpad, controller, controls, countdown, map: { around, floor: null }, hourNow }),
    [around, controller, controls, countdown, dpad, glyph, slots, vitals],
  );

  return { signature, ctx, art: { content, spritesBase, dataScope, scale, words } };
};

export { useHudDrawing };
