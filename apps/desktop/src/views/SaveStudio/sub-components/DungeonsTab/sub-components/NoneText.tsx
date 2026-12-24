/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';

const NoneText = () => {
  const t = useT();
  return <Text variant="caption" tone="muted">{t('save-studio-dungeons:cell.none')}</Text>;
};

export { NoneText };
