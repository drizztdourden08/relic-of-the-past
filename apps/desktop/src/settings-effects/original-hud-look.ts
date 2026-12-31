/* @layer renderer-lib @kind logic */
import { GBA_ENTRIES, gbaValueOf } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { OriginalHudLook } from '@app/stores/hud-settings-store';

const originalHudLook = (settings: GameSettings): OriginalHudLook => {
  const isOn = (id: string): boolean => {
    const entry = GBA_ENTRIES.find((known) => known.id === id);
    return settings.vanillaSafe !== true && entry !== undefined && gbaValueOf(settings, entry) === true;
  };
  return {
    itemByHearts: isOn('itemBoxByHearts'),
    noLifeWord: isOn('noLifeWord'),
    tightMenu: isOn('tightMenu'),
    brackets: isOn('bracketCursor'),
    bottlesApart: isOn('bottlesApart'),
    itemColors: isOn('handheldItemColors'),
  };
};

export { originalHudLook };
