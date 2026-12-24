/* @layer renderer-components @kind component */
import { Box, Icon } from '@drizztdourden08/tessera/primitives';
import { ConfirmIconButton } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { COLOR_NAME_PATTERN } from '@app/hud-layout-editing/palette';
import { ColorField } from './ColorField';
import { InlineNameEdit } from './InlineNameEdit';
import type { PaletteRowProps } from './PaletteRow.type';

const PaletteRow = (props: PaletteRowProps) => {
  const t = useT();
  const { name, color, taken, onChange, onRename, onRemove } = props;

  return (
    <Box className="hud-palette__row">
      <Box className="hud-palette__head">
        <InlineNameEdit
          label={t('hud-editor:palette.name-of', { name })}
          name={name}
          taken={taken}
          pattern={COLOR_NAME_PATTERN}
          ruleText={t('hud-editor:palette.name-rule')}
          takenText={t('hud-editor:palette.name-taken')}
          onRename={onRename}
        />
        <ConfirmIconButton
          size="xs"
          icon={<Icon name="trash-2" size={14} aria-hidden />}
          label={t('hud-editor:palette.remove', { name })}
          confirmLabel={t('hud-editor:palette.remove-confirm')}
          cancelLabel={t('hud-editor:palette.keep')}
          onConfirm={onRemove}
        />
      </Box>
      <ColorField plain label={t('hud-editor:palette.color')} value={color} onChange={onChange} />
    </Box>
  );
};

export { PaletteRow };
