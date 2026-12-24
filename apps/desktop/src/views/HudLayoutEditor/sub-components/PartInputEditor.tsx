/* @layer renderer-components @kind component */
import { HUD_INPUT_KINDS, INPUT_NAME } from '@rotp/hud';
import { Box, Button, Field, Icon, Select, Text } from '@drizztdourden08/tessera/primitives';
import { ConfirmIconButton, InlineEdit } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { starterInput } from '@app/hud-layout-editing/part-edits';
import { PartValueField } from './PartValueField';
import type { PartInputEditorProps } from './PartInputEditor.type';

const PartInputEditor = (props: PartInputEditorProps) => {
  const t = useT();
  const text = useText();
  const { name, input, taken, isBound, scope, insideRepeat, onRename, onKind, onDefault, onRemove } = props;
  const { kind, default: standard } = input;
  const isRequired = standard === undefined;

  const problemOf = (next: string): string | undefined => {
    if (!INPUT_NAME.test(next)) return t('hud-editor:part-inputs.name-rule');
    return next !== name && taken.includes(next) ? t('hud-editor:part-inputs.name-taken') : undefined;
  };

  return (
    <Box className="hud-palette__row">
      <Box className="hud-palette__head">
        <InlineEdit
          dense
          size="sm"
          label={t('hud-editor:part-inputs.name-of', { name })}
          value={name}
          validate={problemOf}
          onCommit={(next) => { if (next !== name) onRename(next); }}
        />
        {!isBound && (
          <ConfirmIconButton
            size="xs"
            icon={<Icon name="trash-2" size={14} aria-hidden />}
            label={t('hud-editor:part-inputs.remove', { name })}
            confirmLabel={t('hud-editor:screens.remove-confirm')}
            cancelLabel={t('hud-editor:part-inputs.keep')}
            onConfirm={onRemove}
          />
        )}
      </Box>
      <Field size="sm" label={t('hud-editor:part-inputs.kind')}>
        <Select
          size="sm"
          value={kind}
          options={HUD_INPUT_KINDS.map((entry) => ({ value: entry.kind, label: text(entry.label) }))}
          onChange={onKind}
        />
      </Field>
      {!isRequired && (
        <PartValueField
          name={name}
          input={input}
          label={t('hud-editor:part-inputs.standard')}
          value={standard}
          onChange={(next) => { if (next !== undefined) onDefault(next); }}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
      {isRequired && <Text className="hud-editor__hint">{t('hud-editor:part-inputs.required')}</Text>}
      {isBound && <Text className="hud-editor__hint">{t('hud-editor:part-inputs.bound')}</Text>}
      <Button size="sm" variant="ghost" onClick={() => onDefault(isRequired ? starterInput(kind) : undefined)}>
        {isRequired ? t('hud-editor:part-inputs.give-standard') : t('hud-editor:part-inputs.drop-standard')}
      </Button>
    </Box>
  );
};

export { PartInputEditor };
