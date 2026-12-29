/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { HudMapSource } from '@rotp/hud';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { minimapSource } from './minimap-source';
import { NO_PALACE } from './minimap-source.constants';

const useMinimapSource = (): HudMapSource => {
  const settings = useHudSettingsStore((s) => s.minimap);
  const byTouch = useTouchProfileActive();
  const isOutside = useGameUIStore((s) => !s.map.isIndoors);
  const inDungeon = useGameUIStore((s) => s.map.isIndoors && (s.map.palaceIndex < NO_PALACE || s.fourSword.isInside));

  return useMemo(() => minimapSource(settings, { byTouch, isOutside, inDungeon }), [byTouch, inDungeon, isOutside, settings]);
};

export { useMinimapSource };
