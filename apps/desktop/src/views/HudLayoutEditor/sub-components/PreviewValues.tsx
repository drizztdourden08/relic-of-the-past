/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { valuesText } from '@app/hud-layout-editing/hidden-part';
import { PreviewField } from './PreviewField';
import type { PreviewValuesProps } from './PreviewValues.type';

const PreviewValues = (props: PreviewValuesProps) => {
  const { values, setValues } = props;
  const t = useT();
  const entries = Object.entries(values);
  if (entries.length === 0) return null;

  return (
    <PreviewField label={t('hud-editor:preview.values')} hint={t('hud-editor:preview.values.hint')}>
      {entries.map(([name, value]) => (
        <Button
          key={name}
          size="sm"
          variant="ghost"
          iconEnd={<Icon name="x" size={14} />}
          aria-label={t('hud-editor:preview.values.clear', { name })}
          onClick={() => setValues(Object.fromEntries(entries.filter(([other]) => other !== name)))}
        >
          {valuesText({ [name]: value })}
        </Button>
      ))}
    </PreviewField>
  );
};

export { PreviewValues };
