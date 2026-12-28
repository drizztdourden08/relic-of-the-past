/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ConfirmIconButton } from '@drizztdourden08/tessera/composites';
import { Flex, Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import type { PackOrderProps } from './PackOrder.type';

const PackOrder = ({ packs, chosen, onMove, onRemove }: PackOrderProps) => {
  const t = useT();
  const { id, name } = chosen;

  return (
    <Flex gap="2xs">
      <IconButton
        size="sm"
        variant="ghost"
        disabled={packs[0] === chosen}
        label={t('views-sprite-studio:packs.moveUp', { name })}
        onClick={() => onMove(id, -1)}
      >
        <Icon name="arrow-up" />
      </IconButton>
      <IconButton
        size="sm"
        variant="ghost"
        disabled={packs.at(-1) === chosen}
        label={t('views-sprite-studio:packs.moveDown', { name })}
        onClick={() => onMove(id, 1)}
      >
        <Icon name="arrow-down" />
      </IconButton>
      <ConfirmIconButton
        key={id}
        size="sm"
        icon={<Icon name="trash-2" />}
        label={t('views-sprite-studio:previews.remove', { name })}
        confirmLabel={t('hud-editor:palette.remove-confirm')}
        cancelLabel={t('hud-editor:palette.keep')}
        onConfirm={() => onRemove(id)}
      />
    </Flex>
  );
};

export { PackOrder };
