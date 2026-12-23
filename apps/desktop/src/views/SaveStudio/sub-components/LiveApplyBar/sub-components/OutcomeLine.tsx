/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { RefusedLine } from './RefusedLine';
import type { OutcomeLineProps } from '../LiveApplyBar.type';

/** Where the draft of the file in play stands: refused, bytes waiting, bytes sent, or nothing to send. */
const OutcomeLine = ({ bytes, outcome }: OutcomeLineProps) => {
  const t = useT();
  if (outcome !== null && !outcome.ok) return <RefusedLine reason={outcome.reason} />;
  if (bytes > 0) return <Text>{t('save-studio-live:pending', { count: bytes })}</Text>;
  if (outcome !== null) return <Text tone="success">{t('save-studio-live:applied', { count: outcome.bytes })}</Text>;

  return <Text>{t('save-studio-live:nothing')}</Text>;
};

export { OutcomeLine };
