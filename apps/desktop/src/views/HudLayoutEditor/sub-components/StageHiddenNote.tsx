/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { elementName, screenName } from '@app/hud-layout-editing/place-name';
import { useSayWords } from '@app/hud-layout-editing/words-text';
import type { StageHiddenNoteProps } from './StageHiddenNote.type';

const StageHiddenNote = (props: StageHiddenNoteProps) => {
  const { part, layout, children } = props;
  const t = useT();
  const say = useSayWords();
  const naming = { layout, t, say };
  const name = elementName(naming, part) ?? screenName(naming, part.screen) ?? part.element;

  return (
    <Box className="hud-stage-hidden" role="status">
      <Text className="hud-stage-hidden__text">
        {part.isShown ? t('hud-editor:stage-hidden.shown', { name }) : t('hud-editor:stage-hidden.note', { name })}
      </Text>
      {children}
    </Box>
  );
};

export { StageHiddenNote };
