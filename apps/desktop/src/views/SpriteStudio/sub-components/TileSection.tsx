/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import { Button, Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { poseUse } from '../behavior/pose-use';
import { CELL } from '../behavior/studio-art.constants';
import { ArtPicture } from './ArtPicture';

const TileSection = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { target, game, view, tools, draft } = editor;
  const use = useMemo(() => poseUse(target, tools.cell ?? ''), [target, tools.cell]);
  const facts = [[
    { label: t('views-sprite-studio:tile.size'), value: t('views-sprite-studio:tile.sizeValue', { size: CELL }) },
    { label: t('views-sprite-studio:tile.used'), value: t('views-sprite-studio:tile.pictures', { count: use.used }) },
    { label: t('views-sprite-studio:tile.mirrored'), value: t('views-sprite-studio:tile.pictures', { count: use.mirrored }) },
  ]];

  return (
    <>
      <StudioSection title={t('views-sprite-studio:tile.title')}>
        <Stack gap="sm">
          <FactsPanel groups={facts} layout="rows" />
          <Text variant="caption" tone="muted">{t('views-sprite-studio:tile.shared')}</Text>
        </Stack>
      </StudioSection>
      <StudioSection title={t('views-sprite-studio:gameArt.title')}>
        <Stack gap="sm">
          <Flex justify="center" className="sprite-studio__game-art">
            <ArtPicture target={target} art={game} layout={view.layout} box={128} label={t('views-sprite-studio:art.game', { name: target.name })} />
          </Flex>
          <Text variant="caption" tone="muted">{t('views-sprite-studio:gameArt.fromRom')}</Text>
          <Button size="sm" variant="secondary" fullWidth disabled={!tools.cell} onClick={editor.copyGameTile}>
            {t('views-sprite-studio:gameArt.copy')}
          </Button>
          <Button size="sm" variant="danger" fullWidth icon={<Icon name="undo-2" />} disabled={draft.art === game} onClick={editor.backToGameArt}>
            {t('views-sprite-studio:action.backToGameArt')}
          </Button>
        </Stack>
      </StudioSection>
    </>
  );
};

export { TileSection };
