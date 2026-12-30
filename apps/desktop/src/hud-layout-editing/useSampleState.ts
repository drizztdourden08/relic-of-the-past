/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { hudClockScope, hudDataScope } from '@rotp/hud';
import { getSpritesBase } from '@rotp/game-data';
import { useSampleMap } from '@app/game/map-view';
import { buildSlotContent } from '@app/hud/slot-content';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { sampleHour } from './sample-hour';
import { samplePadOf } from './sample-pads';
import { SAMPLE_COUNTDOWN, sampleSlotAssignments, sampleSlots, sampleVitals } from './sample-state';
import { HEALTH_PER_HEART, MINIMAP_OF_THE_HUD, SAMPLE_GOAL } from './sample-state.constants';
import type { EditorSampleState, SampleStateArgs } from './sample-state.type';

const useSampleState = (args: SampleStateArgs): EditorSampleState => {
  const t = useT();
  const { packId, packs, slots: schemeSlots, preview } = args;
  const { view, sample, mail, extraArmorPct, values, controller } = preview;
  const { heartMode, showMaxInYellow, countdownStyle } = useHudSettingsStore();
  const maps = useSampleMap();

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
          variant: countdownStyle, total: SAMPLE_COUNTDOWN.total, remaining: SAMPLE_COUNTDOWN.remaining,
          fractionLeft: SAMPLE_COUNTDOWN.fractionLeft,
        },
        map: { around: maps?.around ?? null, floor: maps?.page.view ?? null },
        hourNow: sampleHour,
      },
      mapPage: maps?.page ?? null,
      filledSlots: content.filledSlots,
      controls: content.controls,
      hearts: Math.floor(counters.healthCapacity / HEALTH_PER_HEART),
      dataScope: {
        ...hudDataScope(vitals, slots.length, {
          active: true, seconds: SAMPLE_COUNTDOWN.remaining, frames: SAMPLE_COUNTDOWN.frames,
        }),
        minimap: MINIMAP_OF_THE_HUD,
        ...hudClockScope(sampleHour()),
        ...SAMPLE_GOAL,
        ...content.scope,
        ...values,
      },
      view,
      spritesBase: getSpritesBase(),
    };
  }, [
    controller, countdownStyle, extraArmorPct, heartMode, mail, maps, packId, packs, sample, schemeSlots, showMaxInYellow, t,
    values, view,
  ]);
};

export { useSampleState };
