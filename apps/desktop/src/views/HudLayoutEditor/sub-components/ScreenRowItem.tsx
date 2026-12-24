/* @layer renderer-components @kind component */
import ellipsisIcon from '@iconify-icons/lucide/ellipsis';
import { Box, Icon } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu, ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { useStyleVars } from '../behavior/useStyleVars';
import type { ScreenRowItemProps } from './ScreensPanel.type';

const ScreenRowItem = (props: ScreenRowItemProps) => {
  const t = useT();
  const { row, isOpen, groups, onOpen } = props;
  const { depth, name, hint, icon } = row;
  const ref = useStyleVars({ '--hud-screens-depth': String(depth) });

  return (
    <Box ref={ref} className="hud-screens__row">
      <ListItemRow
        flat
        icon={<Icon icon={icon} size={16} aria-hidden />}
        name={name}
        meta={hint}
        selected={isOpen}
        onClick={onOpen}
        actionVisibility="always"
        action={groups.length > 0 && (
          <DropdownMenu
            trigger={{ label: t('hud-editor:screens.more', { name }), icon: ellipsisIcon, iconOnly: true }}
            variant="ghost"
            size="xs"
            align="end"
            groups={groups}
          />
        )}
      />
    </Box>
  );
};

export { ScreenRowItem };
