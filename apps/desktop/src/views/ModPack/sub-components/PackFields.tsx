/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Field, Flex, Icon, Stack, Text, Textarea, TextInput } from '@drizztdourden08/tessera/primitives';
import { CHANGES_ROWS } from '../ModPack.constants';
import type { PackFieldsProps } from '../ModPack.type';

const PackFields = (props: PackFieldsProps) => {
  const { form: { name, version, changes, pictureName }, onChange, onPicture } = props;
  const t = useT();

  return (
    <Stack gap="md">
      <Flex gap="md" wrap>
        <Field label={t('mods-pack:name')} width="md"><TextInput value={name} onChange={(event) => onChange({ name: event.target.value })} /></Field>
        <Field label={t('mods-pack:version')} width="sm"><TextInput value={version} onChange={(event) => onChange({ version: event.target.value })} /></Field>
      </Flex>
      <Field label={t('mods-pack:changes')} hint={t('mods-pack:changes.hint')}>
        <Textarea value={changes} rows={CHANGES_ROWS} onChange={(event) => onChange({ changes: event.target.value })} />
      </Field>
      <Field label={t('mods-pack:picture')} hint={t('mods-pack:picture.hint')}>
        <Flex gap="sm" align="center">
          <Button variant="secondary" icon={<Icon name="image" />} onClick={onPicture}>{t('mods-pack:picture.choose')}</Button>
          <Text>{pictureName}</Text>
        </Flex>
      </Field>
    </Stack>
  );
};

export { PackFields };
