/* @layer renderer-components @kind component */
import { Box, Icon } from '@drizztdourden08/tessera/primitives';
import { ConfirmIconButton, InlineEdit } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { COLOR_NAME_PATTERN } from '@app/hud-layout-editing/palette';
import { ColorField } from './ColorField';
import type { PaletteRowProps } from './PaletteRow.type';

const PaletteRow = (props: PaletteRowProps) => {
  const t = useT();
  const { name, color, taken, onChange, onRename, onRemove } = props;

  const problemOf = (next: string): string | undefined => {
    if (!COLOR_NAME_PATTERN.test(next)) return t('hud-editor:palette.name-rule');
    return next !== name && taken.includes(next) ? t('hud-editor:palette.name-taken') : undefined;
  };

  return (
    <Box className="hud-palette__row">
      <Box className="hud-palette__head">
        <InlineEdit
          dense
          size="sm"
          label={t('hud-editor:palette.name-of', { name })}
          value={name}
          validate={problemOf}
          onCommit={(next) => { if (next !== name) onRename(next); }}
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
