/* @layer renderer-components @kind component */
import { Box, Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { CARET_ICON } from './OutlineCaret.constants';
import type { OutlineCaretProps } from './OutlineCaret.type';

const OutlineCaret = (props: OutlineCaretProps) => {
  const t = useT();
  const { row, title, springing, onToggle } = props;
  if (!row.hasChildren) return <Box className="hud-outline__caret-spacer" aria-hidden />;

  const classes = ['hud-outline__caret', row.collapsed ? '' : 'is-open', springing ? 'is-springing' : ''];

  return (
    <IconButton
      variant="ghost"
      size="sm"
      className={classes.filter(Boolean).join(' ')}
      label={row.collapsed ? t('hud-editor:outline.expand', { label: title }) : t('hud-editor:outline.collapse', { label: title })}
      onClick={(event) => { event.stopPropagation(); onToggle(); }}
    >
      <Icon className="hud-outline__caret-mark" path={CARET_ICON} size={12} aria-hidden />
    </IconButton>
  );
};

export { OutlineCaret };
