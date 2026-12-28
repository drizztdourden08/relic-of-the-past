/* @layer renderer-components @kind component */
import { Grid, SectionHeader, Stack } from '@drizztdourden08/tessera/primitives';
import { NameFormField } from './sub-components/NameFormField';
import { FORM_COLUMN_WIDTH } from './NameFormsCard.constants';
import type { NameFormsCardProps } from './NameFormsCard.type';

const NameFormsCard = (props: NameFormsCardProps) => {
  const { forms, readOnly, words, onOverride } = props;
  if (forms.length === 0) return null;
  return (
    <Stack gap="xs">
      <SectionHeader title={words.title} subtitle={words.hint} />
      <Grid minColWidth={FORM_COLUMN_WIDTH} gap="sm">
        {forms.map((form) => (
          <NameFormField key={form.id} form={form} readOnly={readOnly} words={words} onOverride={onOverride} />
        ))}
      </Grid>
    </Stack>
  );
};

export { NameFormsCard };
