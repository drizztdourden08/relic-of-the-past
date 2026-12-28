/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Flex, Icon, Pressable, SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { poseLayout } from '../behavior/pose-layout';
import { poseMirrored } from '../behavior/pose-mirrored';
import { CLOCK_SPEEDS } from '../SpriteStudio.constants';
import { ArtPicture } from './ArtPicture';

const PoseTimeline = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { target, view, draft, clock } = editor;
  const { frames } = view;
  if (frames.length === 0) return null;
  const at = Math.max(0, frames.findIndex((frame) => frame.pose.id === view.pose?.id));

  return (
    <Stack gap="sm" className="sprite-studio__timeline">
      <Flex gap="md" align="center" wrap>
        <Button
          size="sm"
          variant="secondary"
          icon={<Icon name={clock.playing ? 'pause' : 'play'} />}
          disabled={frames.length < 2}
          onClick={() => clock.setPlaying(!clock.playing)}
        >
          {t(clock.playing ? 'views-sprite-studio:timeline.pause' : 'views-sprite-studio:timeline.play')}
        </Button>
        <SegmentedControl
          size="sm"
          aria-label={t('views-sprite-studio:timeline.speedLabel')}
          value={clock.speed}
          options={CLOCK_SPEEDS.map((speed) => ({ value: speed, label: t(`views-sprite-studio:timeline.speed.${speed}`) }))}
          onChange={clock.setSpeed}
        />
        <Text variant="caption" tone="muted">{t('views-sprite-studio:timeline.fixed')}</Text>
        <Text variant="label">{t('views-sprite-studio:timeline.position', { number: at + 1, total: frames.length })}</Text>
      </Flex>
      <Flex gap="xs" className="sprite-studio__frames">
        {frames.map((frame, index) => (
          <Pressable
            key={`${frame.pose.id}-${index}`}
            className="sprite-studio__frame"
            aria-pressed={index === at}
            aria-label={t('views-sprite-studio:timeline.frame', { number: index + 1 })}
            onClick={() => view.setPoseId(frame.pose.id)}
          >
            <Box className="sprite-studio__frame-art">
              <ArtPicture target={target} art={draft.art} layout={poseLayout(target, frame.pose)} box={48} label="" />
            </Box>
            <Text variant="caption" tone="muted">
              {t(poseMirrored(frame.pose) ? 'views-sprite-studio:timeline.mirrored' : 'views-sprite-studio:timeline.frames', { count: frame.frames })}
            </Text>
          </Pressable>
        ))}
      </Flex>
    </Stack>
  );
};

export { PoseTimeline };
