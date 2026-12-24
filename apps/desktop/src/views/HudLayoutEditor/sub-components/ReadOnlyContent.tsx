/* @layer renderer-components @kind component */
import { Box, Field, Text } from '@drizztdourden08/tessera/primitives';
import { fieldText } from '@app/hud-layout-editing/field-text';
import type { ElementContentProps } from './ContentSection.type';
import { useT } from '@drizztdourden08/brock-react';

const ReadOnlyContent = (props: Pick<ElementContentProps, 'spec'>) => {
  const t = useT();
  const { type, ...fields } = props.spec;

  return (
    <Box className="hud-inspect__group">
      <Text className="hud-editor__hint">{t('hud-editor:read-only-content.note', { kind: type })}</Text>
      {Object.entries(fields).map(([name, value]) => (
        <Field key={name} size="sm" label={name} className="hud-data-row">
          <Text className="hud-data-row__expr">{fieldText(value)}</Text>
        </Field>
      ))}
    </Box>
  );
};

export { ReadOnlyContent };
