/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudDataScope } from '@rotp/hud';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { useHudWords } from '@app/hooks/useHudWords';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useCountdownContent } from './useCountdownContent';
import { useOwnedScope } from './useOwnedScope';
import { useSlotContent } from './useSlotContent';
import { useVitalsContent } from './useVitalsContent';
import type { HudDrawing } from '../HudLayoutView.type';

const useHudDrawing = (scale: number, glyphPack: string = AUTO_PACK_ID): HudDrawing => {
  const { slots, glyph, controller, controls, filledSlots, signature, scope: held } = useSlotContent(glyphPack);
  const { vitals, hearts, spritesBase } = useVitalsContent(scale);
  const { countdown, source } = useCountdownContent();
  const streamer = useHudSettingsStore((s) => s.streamer);
  const owned = useOwnedScope();
  const words = useHudWords();

  const slotCount = Object.keys(slots).length;
  const dataScope = useMemo(
    () => ({ ...hudDataScope(vitals, slotCount, source, streamer), ...owned, ...held }),
    [held, owned, slotCount, source, streamer, vitals],
  );
  const ctx = useMemo(
    () => ({ hearts, filledSlots, controls, scope: dataScope, words }),
    [controls, dataScope, filledSlots, hearts, words],
  );
  const content = useMemo(() => ({ vitals, slots, glyph, controller, countdown }), [controller, countdown, glyph, slots, vitals]);

  return { signature, ctx, art: { content, spritesBase, dataScope, scale, words } };
};

export { useHudDrawing };
