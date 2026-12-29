/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import { activeControllerKind } from '@app/hud/controller-kind';
import { buildSlotContent } from '@app/hud/slot-content';
import { usePadBindings } from '@app/hud/touch-pad-place';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { declaredDeviceFamily } from './declared-family';
import { deviceFamilyOf } from './device-family';
import { useGlyphPacks } from './useGlyphPacks';
import type { ModernSlot } from '@rotp/game-data';
import type { SlotContent } from '@app/hud/slot-content';
import type { ControlSchemeSlice } from '../HudLayoutView.type';

const useSlotContent = (packId: string = AUTO_PACK_ID): SlotContent => {
  const bindings = usePadBindings();
  const assignments = useControlSchemeStore((s: ControlSchemeSlice) => s.assignments);
  const items = useGameUIStore((s) => s.inventory.items);
  const bottles = useGameUIStore((s) => s.inventory.bottles);
  const shared = useGameUIStore((s) => s.inventory.shared);
  const swordTier = useGameUIStore((s) => s.equipment.sword);
  const arrows = useGameUIStore((s) => s.hud.arrows);
  const bombs = useGameUIStore((s) => s.hud.bombs);
  const packs = useGlyphPacks();

  return useMemo(() => {
    const slots: readonly ModernSlot[] = bindings?.slots ?? [];
    const family = deviceFamilyOf(slots, declaredDeviceFamily());
    return buildSlotContent({
      slots,
      assignments,
      items,
      bottles,
      shared,
      swordTier,
      packId,
      packs,
      family,
      kind: activeControllerKind(slots, family),
      counts: { arrows, bombs },
    });
  }, [arrows, assignments, bindings, bombs, bottles, items, packId, packs, shared, swordTier]);
};

export { useSlotContent };
