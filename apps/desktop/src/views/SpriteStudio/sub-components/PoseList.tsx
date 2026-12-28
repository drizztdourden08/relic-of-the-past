/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Flex, Pressable, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { poseLayout } from '../behavior/pose-layout';
import { poseStatus } from '../behavior/pose-status';
import { sheetLayout } from '../behavior/sheet-layout';
import { ArtPicture } from './ArtPicture';

const TONES = { game: 'neutral', edited: 'warning', done: 'success' } as const;

const PoseList = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { target, game, view, draft } = editor;
  const sheet = useMemo(() => sheetLayout(target), [target]);
  const poses = useMemo(() => target.poses.map((pose) => ({ pose, layout: poseLayout(target, pose) })), [target]);

  const pick = (poseId: string) => {
    view.setPoseId(poseId);
    if (view.mode === 'sheet') view.setMode('picture');
  };

  return (
    <Stack gap="lg" className="sprite-studio__poses">
      <StudioSection title={t('views-sprite-studio:poses.title')}>
        {poses.length === 0 && <Text variant="caption" tone="muted">{t('views-sprite-studio:poses.none')}</Text>}
        <Stack gap="2xs">
          {poses.map(({ pose, layout }, index) => {
            const status = poseStatus({ target, pose, draft: draft.art, saved: draft.saved, game });
            return (
              <Pressable key={pose.id} className="sprite-studio__pose" aria-pressed={!view.sheet && view.pose?.id === pose.id} onClick={() => pick(pose.id)}>
                <ArtPicture target={target} art={draft.art} layout={layout} box={40} label="" />
                <Flex direction="column" gap="2xs" className="sprite-studio__pose-text">
                  <Text variant="label">{t('views-sprite-studio:poses.name', { number: index + 1 })}</Text>
                  <Status tone={TONES[status]} variant="text" size="sm">{t(`views-sprite-studio:poses.status.${status}`)}</Status>
                </Flex>
              </Pressable>
            );
          })}
        </Stack>
      </StudioSection>
      <StudioSection title={t('views-sprite-studio:tiles.title')}>
        <Pressable className="sprite-studio__sheet" aria-pressed={view.sheet} onClick={() => view.setMode('sheet')}>
          <Box className="sprite-studio__sheet-art">
            <ArtPicture target={target} art={draft.art} layout={sheet} box={192} label={t('views-sprite-studio:tiles.label', { name: target.name })} />
          </Box>
          <Text variant="caption" tone="muted">{t('views-sprite-studio:tiles.count', { count: target.cells.length })}</Text>
        </Pressable>
      </StudioSection>
    </Stack>
  );
};

export { PoseList };
