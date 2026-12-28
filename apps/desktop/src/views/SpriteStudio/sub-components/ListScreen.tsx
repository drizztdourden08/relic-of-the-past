/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { Status } from '@drizztdourden08/tessera/primitives';
import { STUDIO_EDITOR_MIN_WIDTH, StudioPanelContent } from '@app/studio';
import { entryInPack } from '../behavior/entry-in-pack';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { useListTools } from '../behavior/useListTools';
import { DETAIL_PANEL_WIDTH, LIST_PANEL_WIDTH } from '../SpriteStudio.constants';
import { EntryDetail } from './EntryDetail';
import { PackFileButtons } from './PackFileButtons';
import { PackList } from './PackList';
import { TargetGrid } from './TargetGrid';

const ListScreen = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { host, entries, view, filter, actions } = model;
  const { pack } = view;
  const toolbar = useListTools(filter);
  const count = entries.filter((entry) => entryInPack(entry, pack)).length;

  return (
    <StudioLayout
      editorLabel={t('views-sprite-studio:list.label')}
      compactToolbar
      editorMinWidth={STUDIO_EDITOR_MIN_WIDTH}
      bar={{
        title: pack?.name ?? t('views-sprite-studio:packs.none'),
        caption: t('views-sprite-studio:packs.title'),
        status: (
          <Status tone="primary" variant="pill" size="sm">
            {t('views-sprite-studio:bar.replaced', { count, total: entries.length })}
          </Status>
        ),
        groups: [{ id: 'pack', label: t('views-sprite-studio:bar.pack'), content: <PackFileButtons model={model} /> }],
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
