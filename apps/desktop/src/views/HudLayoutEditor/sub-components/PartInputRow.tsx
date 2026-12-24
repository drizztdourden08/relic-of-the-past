/* @layer renderer-components @kind component */
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { PartValueField } from './PartValueField';
import type { PartInputRowProps } from './PartContent.type';

const PartInputRow = (props: PartInputRowProps) => {
  const t = useT();
  const { name, input, value, onChange, scope, insideRepeat } = props;
  const isOwn = value !== undefined;
  const isRequired = input.default === undefined;

  const state = (): string => {
    if (isRequired) return isOwn ? t('hud-editor:part-use.required') : t('hud-editor:part-use.unset');
    return isOwn ? t('hud-editor:part-use.own') : t('hud-editor:part-use.standard');
  };

  return (
    <Box
      className="hud-part-input"
      data-own={isOwn ? 'true' : undefined}
      data-missing={isRequired && !isOwn ? 'true' : undefined}
    >
      <PartValueField
        name={name}
        input={input}
        label={name.replaceAll('-', ' ')}
        value={value ?? input.default ?? undefined}
        onChange={onChange}
        scope={scope}
        insideRepeat={insideRepeat}
      />
      <Box className="hud-part-input__foot">
        <Text className="hud-editor__hint">{state()}</Text>
        {isOwn && !isRequired && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>
            {t('hud-editor:part-use.reset')}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export { PartInputRow };
