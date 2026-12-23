/* @layer renderer-components @kind component */
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { isInputValue, partField } from '@app/hud-layout-editing/part-inputs';
import { SettingField } from './SettingField';
import { FIELD_CONTROLS, SchemaFields } from './SchemaFields';
import type { PartInputRowProps } from './PartContent.type';

const PartInputRow = (props: PartInputRowProps) => {
  const t = useT();
  const { name, input, value, onChange, scope, insideRepeat } = props;
  const isOwn = value !== undefined;
  const shown = value ?? input.default ?? undefined;
  const field = partField(name, input);
  const Control = FIELD_CONTROLS[field.type];
  const label = name.replaceAll('-', ' ');
  const set = (next: unknown): void => onChange(isInputValue(next) ? next : undefined);

  return (
    <Box className="hud-part-input" data-own={isOwn ? 'true' : undefined}>
      {Control ? (
        <Control
          field={field}
          label={label}
          value={shown}
          siblings={{}}
          onChange={set}
          scope={scope}
          insideRepeat={insideRepeat}
          Fields={SchemaFields}
        />
      ) : <SettingField label={label} value={shown} onChange={set} />}
      <Box className="hud-part-input__foot">
        <Text className="hud-editor__hint">
          {isOwn ? t('hud-editor:part-use.own') : t('hud-editor:part-use.standard')}
        </Text>
        {isOwn && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{t('hud-editor:part-use.reset')}</Button>
        )}
      </Box>
    </Box>
  );
};

export { PartInputRow };
