/* @layer renderer-components @kind component */
import { Text, Tooltip } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { useScrub } from '../behavior/useScrub';
import type { ScrubLabelProps } from './ScrubLabel.type';

const ScrubLabel = (props: ScrubLabelProps) => {
  const t = useT();
  const { text, isLive, onStep } = props;
  const start = useScrub(onStep);
  if (!isLive) return <Text className="hud-scrub">{text}</Text>;

  return (
    <Tooltip content={t('hud-editor:value-input.scrub')}>
      <Text className="hud-scrub" data-live onPointerDown={start}>{text}</Text>
    </Tooltip>
  );
};

export { ScrubLabel };
