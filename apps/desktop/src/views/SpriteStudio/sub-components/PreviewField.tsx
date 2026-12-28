/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Field, Icon, Stack } from '@drizztdourden08/tessera/primitives';
import type { PreviewFieldProps } from './PreviewField.type';
import { PreviewPicture } from './PreviewPicture';

const PreviewField = ({ previews, full, onAdd, onRemove }: PreviewFieldProps) => {
  const t = useT();

  return (
    <Field label={t('views-sprite-studio:previews.label')} hint={t('views-sprite-studio:previews.hint')}>
      <Stack gap="sm">
        {previews.length > 0 && (
          <Box className="sprite-studio__previews">
            {previews.map((preview) => <PreviewPicture key={preview.name} preview={preview} onRemove={onRemove} />)}
          </Box>
        )}
        <Button size="sm" variant="secondary" icon={<Icon name="plus" />} disabled={full} onClick={onAdd}>
          {t('views-sprite-studio:previews.add')}
        </Button>
      </Stack>
    </Field>
  );
};

export { PreviewField };
