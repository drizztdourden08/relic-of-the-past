/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { StageShownMarksProps } from './StageShownMarks.type';

const StageShownMarks = (props: StageShownMarksProps) => {
  const { entries, scale } = props;
  const t = useT();

  return entries.map(({ id, rect }, at) => (
    <Box
      key={id}
      className="hud-stage-shown"
      style={{ left: rect.x * scale, top: rect.y * scale, width: rect.w * scale, height: rect.h * scale }}
    >
      {at === 0 && <Text className="hud-stage-shown__label">{t('hud-editor:stage-hidden.mark')}</Text>}
    </Box>
  ));
};

export { StageShownMarks };
