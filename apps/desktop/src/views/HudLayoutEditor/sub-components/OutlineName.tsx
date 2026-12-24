/* @layer renderer-components @kind component */
import alertIcon from '@iconify-icons/lucide/triangle-alert';
import { Icon, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { nodeIconOf } from '@app/hud-layout-editing/node-icon';
import type { OutlineNameProps } from './OutlineName.type';

const OutlineName = (props: OutlineNameProps) => {
  const t = useT();
  const text = useText();
  const { row, title, missingSlots, selected, onSelect } = props;
  const { node, cell, locked, isScreen } = row;

  return (
    <Pressable className="hud-outline__name" aria-pressed={selected} onClick={onSelect}>
      <Icon className="hud-outline__glyph" icon={nodeIconOf(node, Boolean(isScreen))} size={12} aria-hidden />
      <Text className="hud-outline__text">{title}</Text>
      {cell && <Text className="hud-outline__badge">{cell}</Text>}
      {locked && <Text className="hud-outline__badge" title={t('hud-editor:outline-name.title.edit-this-from-the-case')}>{text(locked)}</Text>}
      {missingSlots.length > 0 && (
        <Text className="hud-outline__note" title={t('hud-editor:outline-name.title.no-such-button', { slots: missingSlots.join(', ') })}>
          <Icon icon={alertIcon} size={12} aria-hidden />
          {t('hud-editor:outline-name.text.stays-empty')}
        </Text>
      )}
    </Pressable>
  );
};

export { OutlineName };
