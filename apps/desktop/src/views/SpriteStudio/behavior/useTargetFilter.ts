/* @layer renderer-hooks @kind logic */
import { useMemo, useState } from 'react';
import type { EntryTab, ShowFilter, StudioEntry, StudioPack } from '../SpriteStudio.type';
import { TAB_KINDS } from '../SpriteStudio.constants';
import { entryInPack } from './entry-in-pack';
import { placeNames } from './place-names';

const matches = (entry: StudioEntry, query: string): boolean => {
  const wanted = query.trim().toLowerCase();
  if (wanted === '') return true;
  return [entry.name, ...placeNames(entry.screens)].some((text) => text.toLowerCase().includes(wanted));
};

const shown = (show: ShowFilter, replaced: boolean): boolean => show === 'all' || (show === 'replaced') === replaced;

const useTargetFilter = (entries: readonly StudioEntry[], pack: StudioPack | undefined) => {
  const [tab, setTab] = useState<EntryTab>('all');
  const [query, setQuery] = useState('');
  const [show, setShow] = useState<ShowFilter>('all');

  const visible = useMemo(() => entries.filter((entry) => {
    const kind = TAB_KINDS[tab];
    return (kind === null || entry.kind === kind) && matches(entry, query) && shown(show, entryInPack(entry, pack));
  }), [entries, pack, query, show, tab]);

  return { tab, setTab, query, setQuery, show, setShow, visible };
};

export { useTargetFilter };
