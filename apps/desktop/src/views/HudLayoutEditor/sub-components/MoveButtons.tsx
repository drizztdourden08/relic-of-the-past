/* @layer renderer-components @kind component */
import { Flex, Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { MoveButtonsProps } from './MoveButtons.type';

const MoveButtons = (props: MoveButtonsProps) => {
  const t = useT();
  const { index, count, onMove, onRemove } = props;

  return (
    <Flex gap="2xs" align="center">
      <IconButton
        variant="ghost"
        size="sm"
        label={t('hud-editor:case-list-editor.label.move-up')}
        disabled={index === 0}
        onClick={() => onMove(index - 1)}
      ><Icon name="arrow-up" size={14} aria-hidden /></IconButton>
      <IconButton
        variant="ghost"
        size="sm"
        label={t('hud-editor:case-list-editor.label.move-down')}
        disabled={index === count - 1}
        onClick={() => onMove(index + 1)}
      ><Icon name="arrow-down" size={14} aria-hidden /></IconButton>
      {onRemove && (
        <IconButton variant="ghost" size="sm" label={t('hud-editor:entries.remove')} onClick={onRemove}>
          <Icon name="x" size={14} aria-hidden />
        </IconButton>
      )}
    </Flex>
  );
};

export { MoveButtons };
