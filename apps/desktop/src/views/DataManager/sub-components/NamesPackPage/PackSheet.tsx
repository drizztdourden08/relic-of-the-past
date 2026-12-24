/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Tabs } from '@drizztdourden08/tessera/primitives';
import { isNamePresetId } from '@rotp/languages';
import { NameLayers } from '../NameLayers';
import { usePackCells } from './behavior/usePackCells';
import { TABLE_TAB, USE_TAB } from './NamesPackPage.constants';
import type { PackSheetProps } from './NamesPackPage.type';
import { PackNamesPane } from './PackNamesPane';
import { PackHeader } from './sub-components/PackHeader';

const PackSheet = (props: PackSheetProps) => {
  const { draft, pack, packId, packs, sets, installed, onCopy, onSetCreated } = props;
  const t = useT();
  const { save, change } = draft;
  const cells = usePackCells(pack, sets, draft);
  const [tab, setTab] = useState(TABLE_TAB);
  const builtin = isNamePresetId(packId);
  const readOnly = installed || builtin;

  const tabs = useMemo(() => [
    { id: TABLE_TAB, label: t('language-names:page.tab-table') },
    { id: USE_TAB, label: t('language-names:page.tab-use') },
  ], [t]);
  const changeTab = useCallback((next: string) => { void save().then(() => setTab(next)); }, [save]);

  return (
    <Box className="names-pack-page">
      <PackHeader draft={draft} pack={pack} issues={cells.issues} readOnly={readOnly} builtin={builtin} onCopy={onCopy} />
      <Tabs tabs={tabs} activeTab={tab} onTabChange={changeTab} />
      {tab === USE_TAB ? (
        <Box className="names-pack-page__use">
          <NameLayers packId={packId} packs={packs} onSetCreated={onSetCreated} />
        </Box>
      ) : (
        <PackNamesPane pack={pack} sets={sets} cells={cells} readOnly={readOnly} onChange={change} />
      )}
    </Box>
  );
};

export { PackSheet };
