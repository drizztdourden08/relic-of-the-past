/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Field, Select, Stack, TextInput, Textarea } from '@drizztdourden08/tessera/primitives';
import { HUD_PACK_TEXT_LIMITS, LICENSES } from '@rotp/hub-contracts';
import type { HudFactsFieldsProps } from './HudFactsFields.type';

const HudFactsFields = (props: HudFactsFieldsProps) => {
  const { facts, onChange } = props;
  const t = useT();
  const text = useText();
  const licenses = useMemo(
    () => LICENSES.map(({ id, label, description }) => ({ value: id, label, description: text(description) })),
    [text],
  );
  const { short, description } = HUD_PACK_TEXT_LIMITS;

  return (
    <Stack gap="sm">
      <Field label={t('hud-editor:packs.field.name')} required>
        <TextInput value={facts.name} maxLength={short} onChange={(e) => onChange('name', e.target.value)} />
      </Field>
      <Field label={t('hud-editor:packs.field.author')} required>
        <TextInput value={facts.author} maxLength={short} onChange={(e) => onChange('author', e.target.value)} />
      </Field>
      <Field label={t('hud-editor:packs.field.version')} required>
        <TextInput value={facts.version} maxLength={short} onChange={(e) => onChange('version', e.target.value)} />
      </Field>
      <Field label={t('hud-editor:packs.field.license')}>
        <Select value={facts.license} options={licenses} onChange={(id) => onChange('license', id)} />
      </Field>
      <Field label={t('hud-editor:packs.field.description')}>
        <Textarea value={facts.description} maxLength={description} onChange={(e) => onChange('description', e.target.value)} />
      </Field>
    </Stack>
  );
};

export { HudFactsFields };
