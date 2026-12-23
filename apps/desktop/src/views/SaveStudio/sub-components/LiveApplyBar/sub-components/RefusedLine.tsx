/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { HINT_KEYS } from '../LiveApplyBar.constants';
import type { RefusedLineProps } from '../LiveApplyBar.type';

/** Why the game took no change: the state that refused, or the memory tool's own line. */
const RefusedLine = ({ reason }: RefusedLineProps) => {
  const t = useT();
  const hintKey = HINT_KEYS[reason];

  return (
    <>
      <Text tone="danger">{t('save-studio-live:refused')}</Text>
      {hintKey === undefined ? <Text variant="caption" tone="muted">{reason}</Text> : <Text>{t(hintKey)}</Text>}
    </>
  );
};

export { RefusedLine };
