/* @layer renderer-components @kind component */
import { Box, Icon, IconButton, Select, Tooltip } from '@drizztdourden08/tessera/primitives';
import gridIcon from '@iconify-icons/lucide/grid-3x3';
import { ZOOM_LEVELS } from '@app/hud-layout-editing/stage-view';
import type { StageZoomBarProps } from './StageZoomBar.type';
import { useT } from '@drizztdourden08/brock-react';

const StageZoomBar = (props: StageZoomBarProps) => {
  const t = useT();
  const { zoom, showGrid, onToggleGrid } = props;
  const options = [
    { value: 'fit', label: t('hud-editor:stage-zoom.fit') },
    ...ZOOM_LEVELS.map((level) => ({ value: String(level), label: t('hud-editor:stage-zoom.times', { level }) })),
  ];

  return (
    <Box className="hud-zoom-bar" role="group" aria-label={t('hud-editor:stage-zoom.aria')}>
      <Tooltip content={t('hud-editor:stage-zoom.hint')}>
        <Box className="hud-zoom-bar__level">
          <Select
            size="sm"
            aria-label={t('hud-editor:stage-zoom.aria')}
            value={String(zoom.level)}
            options={options}
            onChange={(next) => zoom.setLevel(next === 'fit' ? 'fit' : Number(next))}
          />
        </Box>
      </Tooltip>
      <IconButton variant="ghost" active={showGrid} label={t('hud-editor:stage-zoom.grid')} title={t('hud-editor:stage-zoom.grid')} onClick={onToggleGrid}>
        <Icon icon={gridIcon} size={16} aria-hidden />
      </IconButton>
    </Box>
  );
};

export { StageZoomBar };
