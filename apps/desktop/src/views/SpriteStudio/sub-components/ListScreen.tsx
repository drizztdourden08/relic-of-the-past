/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Button, Icon, SearchInput, SegmentedControl, Select, Status } from '@drizztdourden08/tessera/primitives';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPanelContent } from '@app/studio';
import { entryInPack } from '../behavior/entry-in-pack';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { DETAIL_PANEL_WIDTH, ENTRY_TABS, LIST_PANEL_WIDTH, SHOW_FILTERS } from '../SpriteStudio.constants';
import { EntryDetail } from './EntryDetail';
import { ListImport } from './ListImport';
import { PackList } from './PackList';
import { TargetGrid } from './TargetGrid';

const ListScreen = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { host, entries, view, filter, actions } = model;
  const { pack } = view;
  const target = view.entry?.target;
  const game = target ? model.gameArt[target.id] : undefined;
  const replaced = entries.filter((entry) => entryInPack(entry, pack)).length;

  const fileGroup = {
    id: 'pack',
    label: t('views-sprite-studio:bar.pack'),
    content: (
      <>
        <Button variant="secondary" size="sm" icon={<Icon name="folder-open" />} onClick={() => void actions.openFile()}>
          {t('views-sprite-studio:packs.import')}
        </Button>
        {pack?.origin === 'mine' && target && game ? (
          <ListImport
            key={`${pack.id}/${target.id}`}
            target={target}
            game={game}
            replacement={pack.replacements.find((candidate) => candidate.target === target.id)}
            onSave={actions.saveReplacement}
          />
        ) : (
          <Button variant="secondary" size="sm" icon={<Icon name="upload" />} disabled>{t('views-sprite-studio:action.importPng')}</Button>
        )}
        <Button variant="secondary" size="sm" icon={<Icon name="download" />} disabled={!pack} onClick={() => view.openDialog('export')}>
          {t('views-sprite-studio:action.exportPack')}
        </Button>
        <Button variant="primary" size="sm" icon={<Icon name="play" />} disabled={!pack} onClick={() => pack && void host.useInGame(pack.id)}>
          {t('views-sprite-studio:action.useInGame')}
        </Button>
      </>
    ),
  };

  const toolbar = [
    {
      id: 'kind',
      label: t('views-sprite-studio:filter.kind'),
      content: (
        <SegmentedControl
          size="sm"
          aria-label={t('views-sprite-studio:filter.kind')}
          value={filter.tab}
          options={ENTRY_TABS.map((tab) => ({ value: tab, label: t(`views-sprite-studio:tab.${tab}`) }))}
          onChange={filter.setTab}
        />
      ),
    },
    {
      id: 'search',
      label: t('views-sprite-studio:filter.search'),
      content: <SearchInput size="sm" value={filter.query} placeholder={t('views-sprite-studio:filter.searchHint')} aria-label={t('views-sprite-studio:filter.search')} onChange={filter.setQuery} />,
    },
    {
      id: 'show',
      label: t('views-sprite-studio:filter.show'),
      content: (
        <Select
          size="sm"
          aria-label={t('views-sprite-studio:filter.show')}
          value={filter.show}
          options={SHOW_FILTERS.map((show) => ({ value: show, label: t(`views-sprite-studio:show.${show}`) }))}
          onChange={(show) => filter.setShow(SHOW_FILTERS.find((known) => known === show) ?? 'all')}
        />
      ),
    },
  ];

  return (
    <StudioLayout
      editorLabel={t('views-sprite-studio:list.label')}
      editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
      bar={{
        title: t('views-sprite-studio:title'),
        caption: pack?.name ?? t('views-sprite-studio:packs.none'),
        status: <Status tone="primary" variant="pill" size="sm">{t('views-sprite-studio:bar.replaced', { count: replaced, total: entries.length })}</Status>,
        groups: [fileGroup],
      }}
      toolbar={toolbar}
      start={{
        title: t('views-sprite-studio:packs.title'),
        width: LIST_PANEL_WIDTH,
        storageKey: 'sprite-studio-packs',
        content: (
          <StudioPanelContent>
            <PackList
              packs={host.packs}
              selectedId={pack?.id}
              onSelect={view.selectPack}
              onCreate={() => void actions.create()}
              onMove={actions.move}
              onToggle={(packId, on) => void host.setPackOn(packId, on)}
              onRemove={(packId) => void host.removePack(packId)}
              onPackage={() => view.openDialog('package')}
            />
          </StudioPanelContent>
        ),
      }}
      end={{
        title: t('views-sprite-studio:detail.title'),
        width: DETAIL_PANEL_WIDTH,
        storageKey: 'sprite-studio-detail',
        content: <StudioPanelContent><EntryDetail model={model} /></StudioPanelContent>,
      }}
    >
      <TargetGrid model={model} />
    </StudioLayout>
  );
};

export { ListScreen };
