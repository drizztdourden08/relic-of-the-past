/* @layer renderer-components @kind component */
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { refusalFacts } from '../behavior/refusal-facts';
import type { RefusalCalloutProps } from '../ManualSaveDialog.type';

/** Why no save was built, with a button that takes the nearest valid position when the tool names one. */
const RefusalCallout = ({ refusal, onMoveTo }: RefusalCalloutProps) => {
  const t = useT();
  const { messageKey, suggestion, detail } = refusalFacts(refusal);

  const action = suggestion === null ? undefined : (
    <Button variant="secondary" size="sm" onClick={() => onMoveTo(suggestion)}>
      {t('save-studio-manual:suggestion.use')}
    </Button>
  );

  return (
    <Callout tone="danger" title={t('save-studio-manual:failure.title')} action={action}>
      <Stack gap="xs">
        <Text>{t(messageKey)}</Text>
        {suggestion !== null && <Text>{t('save-studio-manual:suggestion.line', { x: suggestion.x, y: suggestion.y })}</Text>}
        {detail !== null && <Text variant="caption" tone="muted">{detail}</Text>}
      </Stack>
    </Callout>
  );
};

export { RefusalCallout };
