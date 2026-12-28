/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, Flex, Icon, IconButton, Tag } from '@drizztdourden08/tessera/primitives';
import type { PreviewFieldProps } from './PreviewField.type';

const PreviewField = ({ previews, full, onAdd, onRemove }: PreviewFieldProps) => {
  const t = useT();

  return (
    <Field label={t('views-sprite-studio:previews.label')} hint={t('views-sprite-studio:previews.hint')}>
      <Flex gap="sm" align="center" wrap>
        {previews.map((preview) => (
          <Flex key={preview.name} gap="2xs" align="center">
            <Tag>{preview.name}</Tag>
            <IconButton size="xs" variant="ghost" label={t('views-sprite-studio:previews.remove', { name: preview.name })} onClick={() => onRemove(preview.name)}>
              <Icon name="x" />
            </IconButton>
          </Flex>
        ))}
        <Button size="sm" variant="secondary" icon={<Icon name="plus" />} disabled={full} onClick={onAdd}>
          {t('views-sprite-studio:previews.add')}
        </Button>
      </Flex>
    </Field>
  );
};

export { PreviewField };
