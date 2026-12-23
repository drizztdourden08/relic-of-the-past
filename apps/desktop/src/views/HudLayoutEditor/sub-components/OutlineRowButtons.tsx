/* @layer renderer-components @kind component */
import eyeIcon from '@iconify-icons/lucide/eye';
import eyeOffIcon from '@iconify-icons/lucide/eye-off';
import lockIcon from '@iconify-icons/lucide/lock';
import lockOpenIcon from '@iconify-icons/lucide/lock-open';
import trashIcon from '@iconify-icons/lucide/trash-2';
import { Box, Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { OutlineRowButtonsProps } from './OutlineRowButtons.type';

const OutlineRowButtons = (props: OutlineRowButtonsProps) => {
  const t = useT();
  const { id, title, marks, onRemove } = props;
  const { hidden, pinned } = marks;
  const isHidden = hidden.isOn(id);
  const isPinned = pinned.isOn(id);

  return (
    <Box className={`hud-outline__buttons${isHidden || isPinned ? ' is-set' : ''}`} onPointerDown={(event) => event.stopPropagation()}>
      <IconButton
        variant="ghost" size="2xs" disabled={hidden.isInherited(id)} aria-pressed={isHidden}
        label={isHidden ? t('hud-editor:outline.show', { label: title }) : t('hud-editor:outline.hide', { label: title })}
        title={t('hud-editor:outline.hide-hint')} onClick={() => hidden.toggle(id)}
      >
        <Icon icon={isHidden ? eyeOffIcon : eyeIcon} size={12} aria-hidden />
      </IconButton>
      <IconButton
        variant="ghost" size="2xs" disabled={pinned.isInherited(id)} aria-pressed={isPinned}
        label={isPinned ? t('hud-editor:outline.unlock', { label: title }) : t('hud-editor:outline.lock', { label: title })}
        title={t('hud-editor:outline.lock-hint')} onClick={() => pinned.toggle(id)}
      >
        <Icon icon={isPinned ? lockIcon : lockOpenIcon} size={12} aria-hidden />
      </IconButton>
      {onRemove && (
        <IconButton variant="ghost" size="2xs" label={t('hud-editor:outline.remove', { label: title })} onClick={onRemove}>
          <Icon icon={trashIcon} size={12} aria-hidden />
        </IconButton>
      )}
    </Box>
  );
};

export { OutlineRowButtons };
