/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, EmptyState, SectionHeader, Stack } from '@drizztdourden08/tessera/primitives';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { ENTRY_TABS, TAB_KINDS } from '../SpriteStudio.constants';
import { TargetTile } from './TargetTile';

const GROUPS = ENTRY_TABS.filter((tab) => TAB_KINDS[tab] !== null);

const TargetGrid = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { view, filter, gameArt, buildingArt } = model;
  const groups = GROUPS
    .map((tab) => ({ tab, entries: filter.visible.filter((entry) => entry.kind === TAB_KINDS[tab]) }))
    .filter((group) => group.entries.length > 0);

  if (groups.length === 0) {
    return <EmptyState title={t('views-sprite-studio:grid.emptyTitle')} message={t('views-sprite-studio:grid.empty')} />;
  }

  return (
    <Stack gap="xl" className="sprite-studio__browser">
      {groups.map((group) => (
        <Stack key={group.tab} gap="md">
          <SectionHeader title={t(`views-sprite-studio:tab.${group.tab}`)} count={group.entries.length} />
          <Box className="sprite-studio__grid">
            {group.entries.map((entry) => (
              <TargetTile
                key={entry.id}
                entry={entry}
                pack={view.pack}
                game={gameArt[entry.id]}
                building={buildingArt[entry.id]}
                selected={view.entry?.id === entry.id}
                onSelect={view.selectEntry}
              />
            ))}
          </Box>
        </Stack>
      ))}
    </Stack>
  );
};

export { TargetGrid };
