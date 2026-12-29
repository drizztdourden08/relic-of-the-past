/* @layer renderer-hooks @kind logic */
import { useDeferredValue, useMemo, useState } from 'react';
import type { EntryTab, ShowFilter, StudioEntry, StudioPack } from '../SpriteStudio.type';
import { ANY_REGION, TAB_KINDS } from '../SpriteStudio.constants';
import { entryInPack } from './entry-in-pack';
import { entryMatches } from './entry-matches';
import { inRegion } from './in-region';
import { regionsOfEntries } from './regions-of-entries';

const shown = (show: ShowFilter, replaced: boolean): boolean => show === 'all' || (show === 'replaced') === replaced;

const useTargetFilter = (entries: readonly StudioEntry[], pack: StudioPack | undefined) => {
  const [tab, setTab] = useState<EntryTab>('all');
  const [query, setQuery] = useState('');
  const [show, setShow] = useState<ShowFilter>('all');
  const [region, setRegion] = useState(ANY_REGION);
  const wanted = useDeferredValue(query);
  const regions = useMemo(() => regionsOfEntries(entries), [entries]);

  const visible = useMemo(() => entries.filter((entry) => {
    const kind = TAB_KINDS[tab];
    return (kind === null || entry.kind === kind)
      && inRegion(entry, region)
      && entryMatches(entry, wanted)
      && shown(show, entryInPack(entry, pack));
  }), [entries, pack, region, show, tab, wanted]);

  return { tab, setTab, query, setQuery, show, setShow, region, setRegion, regions, visible };
};

export { useTargetFilter };
