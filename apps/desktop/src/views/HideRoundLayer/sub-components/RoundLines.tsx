/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { HudNotice } from '@app/compounds/HudNotice';
import { useLayoutNotices } from '@app/hooks/useLayoutNotices';
import { STEADY } from '../HideRoundLayer.constants';
import type { RoundLinesProps } from '../HideRoundLayer.type';

const RoundLines = ({ lines, height }: RoundLinesProps) => {
  const skin = useLayoutNotices(height);
  return lines.map(({ id, values }) => (skin === null
    ? (
      <Box key={id} className="hide-round__line" data-tone={values.tone}>
        <Text className="hide-round__title">{values.title}</Text>
        {values.detail !== undefined && <Text className="hide-round__detail">{values.detail}</Text>}
      </Box>
    )
    : (
      <HudNotice
        key={id} design={skin.design} values={values} timing={STEADY}
        scale={skin.scale} spritesBase={skin.spritesBase} streamer={skin.streamer} words={skin.words}
      />
    )));
};

export { RoundLines };
