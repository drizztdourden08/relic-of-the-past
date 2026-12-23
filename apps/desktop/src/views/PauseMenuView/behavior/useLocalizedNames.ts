/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { PauseLabelKey } from '@rotp/languages';
import { defaultPauseNames } from '@rotp/languages';
import { getActiveProfileId } from '@app/game';
import { loadNameTable } from './load-name-table';
import { ABILITY_SLOT_PREFIX, LABEL_SLOT_PREFIX } from '../PauseMenuView.constants';
import type { LocalizedNames, SetPauseNames } from '../PauseMenuView.type';

const pick = (value: string | undefined, fallback: string): string =>
  (value?.trim() ? value : fallback);

const useLocalizedNames = (): LocalizedNames => {
  const profileId = getActiveProfileId();
  const [names, setNames] = useState<SetPauseNames | null>(null);
  const table = names?.table;
  const typed = names?.typed;

  useEffect(() => {
    let live = true;
    void loadNameTable(profileId).then((next) => { if (live) setNames(next); });
    return () => { live = false; };
  }, [profileId]);

  const itemName = useCallback((recordId: string, tier: number): string => {
    const { items } = defaultPauseNames;
    const key = `${recordId}-${tier}`;
    const baseKey = `${recordId}-1`;
    const translated = pick(table?.items[key], pick(table?.items[baseKey], ''));
    return pick(translated, pick(items[key], items[baseKey] ?? ''));
  }, [table]);

  const bottleName = useCallback((content: number): string =>
    pick(table?.bottles[content], defaultPauseNames.bottles[content] ?? ''), [table]);

  const label = useCallback((key: PauseLabelKey): string =>
    pick(typed?.[`${LABEL_SLOT_PREFIX}${key}`], pick(table?.labels[key], defaultPauseNames.labels[key])), [table, typed]);

  const ability = useCallback((id: string): string =>
    pick(typed?.[`${ABILITY_SLOT_PREFIX}${id}`], ''), [typed]);

  const setItemName = useCallback((recordId: string, tier: number): string =>
    pick(table?.items[`${recordId}-${tier}`], ''), [table]);

  return { itemName, bottleName, label, ability, setItemName };
};

export { useLocalizedNames };
