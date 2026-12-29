/* @layer renderer-hud @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { resolvePalette } from '@rotp/packs';
import { readWornSheet } from '@app/game/player-sheet/read-worn-sheet';
import { liveSettingsNow } from '@app/game/live-settings';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import type { GloveLevel, OutfitId, PlayerSheet, Wearing } from '@rotp/game-data';
import { ARMOUR_OUTFITS, MAX_GLOVES } from '../EnhancedPauseView.constants';
import type { HeroWearing } from '../EnhancedPauseView.type';

const outfitFor = (armour: number): OutfitId =>
  ARMOUR_OUTFITS[Math.min(Math.max(armour, 0), ARMOUR_OUTFITS.length - 1)] ?? ARMOUR_OUTFITS[0];

const glovesFor = (gloves: number): GloveLevel =>
  Math.min(Math.max(Math.trunc(gloves) || 0, 0), MAX_GLOVES) as GloveLevel;

const useHeroWearing = (): HeroWearing => {
  const armour = useGameUIStore((s) => s.equipment.armor);
  const gloves = useGameUIStore((s) => s.equipment.gloves);
  const romFile = useSpriteAvailabilityStore((s) => s.romFile);
  const custom = liveSettingsNow()?.linkSprite ?? null;

  const [read, setSheet] = useState<PlayerSheet | null>(null);
  const sheet = useFedCoreStore((s) => s.fed?.hero) ?? read;

  useEffect(() => {
    let live = true;
    void readWornSheet(romFile, custom).then((next) => { if (live) setSheet(next); });
    return () => { live = false; };
  }, [custom, romFile]);

  const wearing = useMemo<Wearing>(
    () => ({ outfit: outfitFor(armour), gloves: glovesFor(gloves) }),
    [armour, gloves],
  );

  const row = useMemo(() => (sheet ? resolvePalette(sheet, wearing) : null), [sheet, wearing]);

  return { sheet, row, wearing };
};

export { useHeroWearing };
