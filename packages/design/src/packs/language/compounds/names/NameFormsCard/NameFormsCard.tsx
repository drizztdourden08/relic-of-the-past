/* @layer renderer-components @kind component */
import { SectionHeader, Stack } from '@drizztdourden08/tessera/primitives';
import { NameFormField } from './NameFormField';
import type { NameFormsCardProps } from './NameFormsCard.type';

const NameFormsCard = (props: NameFormsCardProps) => {
  const { forms, readOnly, words, onOverride } = props;
  if (forms.length === 0) return null;
  return (
    <Stack gap="xs">
      <SectionHeader title={words.title} subtitle={words.hint} />
      {forms.map((form) => (
        <NameFormField key={form.id} form={form} readOnly={readOnly} words={words} onOverride={onOverride} />
      ))}
    </Stack>
  );
};

export { NameFormsCard };
