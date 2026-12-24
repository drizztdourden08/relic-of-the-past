/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';

const SpacerContent = () => {
  const t = useT();
  return <Text className="hud-editor__hint">{t('hud-editor:structural-content.text.a-spacer-draws-nothing')}</Text>;
};

export { SpacerContent };
