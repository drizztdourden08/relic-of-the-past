/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Center, EmptyState, Spinner, Tabs } from '@drizztdourden08/tessera/primitives';
import { isNamePresetId } from '@rotp/languages';
import { NameLayers } from '../NameLayers';
import { usePackDraft } from './behavior/usePackDraft';
import { TABLE_TAB, USE_TAB } from './NamesPackPage.constants';
import type { NamesPackPageProps } from './NamesPackPage.type';
import { PackNamesPane } from './PackNamesPane';
import { PackHeader } from './sub-components/PackHeader';
import './NamesPackPage.css';

const NamesPackPage = (props: NamesPackPageProps) => {
  const { packId, revision, packs, sets, installed, onSaved, onCopy, onSetCreated } = props;
  const t = useT();
  const draft = usePackDraft({ packId, revision, onSaved });
  const { pack, loading, save, change } = draft;
  const [tab, setTab] = useState(TABLE_TAB);
  const builtin = isNamePresetId(packId);
  const readOnly = installed || builtin;

  const tabs = useMemo(() => [
    { id: TABLE_TAB, label: t('language-names:page.tab-table') },
    { id: USE_TAB, label: t('language-names:page.tab-use') },
  ], [t]);
  const changeTab = useCallback((next: string) => { void save().then(() => setTab(next)); }, [save]);

  if (loading) return <Center><Spinner /></Center>;
  if (pack === null) return <EmptyState message={t('language-names:page.unreadable')} />;

  return (
    <Box className="names-pack-page">
      <PackHeader draft={draft} pack={pack} readOnly={readOnly} builtin={builtin} onCopy={onCopy} />
      <Tabs tabs={tabs} activeTab={tab} onTabChange={changeTab} />
      {tab === USE_TAB ? (
        <Box className="names-pack-page__use">
          <NameLayers packId={packId} packs={packs} onSetCreated={onSetCreated} />
        </Box>
      ) : (
        <PackNamesPane pack={pack} sets={sets} readOnly={readOnly} onChange={change} />
      )}
    </Box>
  );
};

export { NamesPackPage };
