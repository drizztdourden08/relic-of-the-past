/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { PauseLabelKey } from '@rotp/languages';
import { defaultPauseNames } from '@rotp/languages';
import { getActiveProfileId } from '@app/game';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { gameBottleName } from './game-bottle-name';
import { gameItemName } from './game-item-name';
import { loadNameTable } from './load-name-table';
import { useGameTag } from './useGameTag';
import { ABILITY_SLOT_PREFIX, LABEL_SLOT_PREFIX } from '../PauseMenuView.constants';
import type { LocalizedNames, SetPauseNames } from '../PauseMenuView.type';

const pick = (value: string | undefined, fallback: string): string =>
  (value?.trim() ? value : fallback);

const useLocalizedNames = (): LocalizedNames => {
  const profileId = getActiveProfileId();
  const [read, setNames] = useState<SetPauseNames | null>(null);
  const names = useFedCoreStore((s) => s.fed?.pauseNames) as SetPauseNames | null | undefined ?? read;
  const locale = useGameTag();
  const table = names?.table;
  const original = names?.original;
  const typed = names?.typed;

  useEffect(() => {
    let live = true;
    void loadNameTable(profileId).then((next) => { if (live) setNames(next); });
    return () => { live = false; };
  }, [profileId]);

  const itemName = useCallback((recordId: string, tier: number): string => {
    const key = `${recordId}-${tier}`;
    const stored = pick(table?.items[key], table?.items[`${recordId}-1`] ?? '');
    return pick(stored, pick(original?.items[key], gameItemName(recordId, tier, locale)));
  }, [locale, original, table]);

  const bottleName = useCallback((content: number): string => {
    const cartridge = pick(original?.bottles[content], gameBottleName(content, locale));
    return pick(table?.bottles[content], cartridge);
  }, [locale, original, table]);

  const label = useCallback((key: PauseLabelKey): string =>
    pick(typed?.[`${LABEL_SLOT_PREFIX}${key}`], pick(table?.labels[key], defaultPauseNames.labels[key])), [table, typed]);

  const ability = useCallback((id: string): string =>
    pick(typed?.[`${ABILITY_SLOT_PREFIX}${id}`], ''), [typed]);

  return { itemName, bottleName, label, ability };
};

export { useLocalizedNames };
