/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Button, Callout } from '@drizztdourden08/tessera/primitives';
import { elementName, screenName } from '@app/hud-layout-editing/place-name';
import { useSayWords } from '@app/hud-layout-editing/words-text';
import { TROUBLE_TEXTS } from './StageTrouble.constants';
import type { StageTroubleProps } from './StageTrouble.type';

const StageTrouble = (props: StageTroubleProps) => {
  const { trouble, layout, onJump, children } = props;
  const t = useT();
  const text = useText();
  const say = useSayWords();
  const { code, screen, element } = trouble;
  const naming = { layout, t, say };
  const name = elementName(naming, trouble) ?? screenName(naming, screen) ?? element;

  return (
    <Box className="hud-stage-frame__trouble" role="status">
      <Callout
        tone="warning"
        title={t('hud-editor:stage-trouble.title')}
        action={(
          <Box className="hud-stage-frame__trouble-actions">
            {children}
            <Button size="sm" onClick={() => onJump(screen, element)}>{t('hud-editor:packs.go-there')}</Button>
          </Box>
        )}
      >
        {text(TROUBLE_TEXTS[code]({ name, slot: t('hud:schema.part.page') }))}
      </Callout>
    </Box>
  );
};

export { StageTrouble };
