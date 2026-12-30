/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Toggle, Tooltip } from '@drizztdourden08/tessera/primitives';
import { isLargeLayout, largeLayoutId, plainLayoutId } from '@rotp/hud';
import type { HudSizeToggleProps } from './HudSizeToggle.type';
import './HudSizeToggle.css';

const HudSizeToggle = (props: HudSizeToggleProps) => {
  const { layoutId, disabled = false, onChange } = props;
  const t = useT();
  const large = largeLayoutId(layoutId);
  if (large === null) return null;

  return (
    <Box className="hud-size-toggle">
      <Tooltip content={t('settings-hud:hud-large.description')}>
        <Box>
          <Toggle
            size="sm"
            label={t('settings-hud:hud-large.label')}
            checked={isLargeLayout(layoutId)}
            disabled={disabled}
            onChange={(isOn) => onChange(isOn ? large : plainLayoutId(layoutId))}
          />
        </Box>
      </Tooltip>
    </Box>
  );
};

export { HudSizeToggle };
