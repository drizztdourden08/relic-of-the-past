/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudMapScope } from '@rotp/hud';
import { useMapAround, usePlaceName } from '@app/game/map-view';
import type { MapSignGroup } from '@app/game/map-view';
import { useMinimapSource } from '@app/hud/minimap-scope';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import type { Minimap } from '../HudLayoutView.type';

const useMinimap = (): Minimap => {
  const { minimapSigns, minimapTurns } = useHudSettingsStore((s) => s.minimap);
  const source = useMinimapSource();
  const placeName = usePlaceName();
  const signs = useMemo(
    () => new Set(minimapSigns.filter((sign): sign is MapSignGroup => sign !== 'name')), [minimapSigns],
  );
  const around = useMapAround(source.shown > 0, signs, minimapTurns);

  return useMemo(() => ({ scope: hudMapScope(source), around, placeName }), [around, placeName, source]);
};

export { useMinimap };
