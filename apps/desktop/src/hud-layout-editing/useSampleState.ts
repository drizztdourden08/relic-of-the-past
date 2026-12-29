/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { hudDataScope } from '@rotp/hud';
import { getSpritesBase } from '@rotp/game-data';
import { buildSlotContent } from '@app/hud/slot-content';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { samplePadOf } from './sample-pads';
import { SAMPLE_COUNTDOWN, sampleSlotAssignments, sampleSlots, sampleVitals } from './sample-state';
import { HEALTH_PER_HEART } from './sample-state.constants';
import type { EditorSampleState, SampleStateArgs } from './sample-state.type';

const useSampleState = (args: SampleStateArgs): EditorSampleState => {
  const t = useT();
  const { packId, packs, slots: schemeSlots, preview } = args;
  const { view, sample, mail, extraArmorPct, values, controller } = preview;
  const { heartMode, showMaxInYellow, countdownStyle } = useHudSettingsStore();

  return useMemo(() => {
    const { counters, items, bottles, swordTier, isEmptyHanded } = sample;
    const { slots, family, kind } = samplePadOf(controller, schemeSlots.length > 0 ? schemeSlots : sampleSlots(t));
    const content = buildSlotContent({
      slots,
      assignments: sampleSlotAssignments(slots, isEmptyHanded),
      items,
      bottles,
      swordTier,
      packId,
      packs,
      family,
      kind,
      counts: counters,
    });

    const vitals = sampleVitals({
      counters, armor: mail, extraArmorPct, bowTier: items[0] ?? 0, heartMode, showMaxInYellow,
    });

    return {
      slots,
      content: {
        vitals,
        slots: content.slots,
        glyph: content.glyph,
        controller: content.controller,
        controls: content.controls,
        dpad: content.dpad,
        countdown: {
          variant: countdownStyle,
          total: SAMPLE_COUNTDOWN.total,
          remaining: SAMPLE_COUNTDOWN.remaining,
          fractionLeft: SAMPLE_COUNTDOWN.fractionLeft,
        },
      },
      filledSlots: content.filledSlots,
      controls: content.controls,
      hearts: Math.floor(counters.healthCapacity / HEALTH_PER_HEART),
      dataScope: {
        ...hudDataScope(vitals, slots.length, {
          active: true, seconds: SAMPLE_COUNTDOWN.remaining, frames: SAMPLE_COUNTDOWN.frames,
        }),
        ...content.scope,
        ...values,
      },
      view,
      spritesBase: getSpritesBase(),
    };
  }, [
    controller, countdownStyle, extraArmorPct, heartMode, mail, packId, packs, sample, schemeSlots, showMaxInYellow, t,
    values, view,
  ]);
};

export { useSampleState };
