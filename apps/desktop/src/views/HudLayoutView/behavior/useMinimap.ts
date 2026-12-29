/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudMapScope } from '@rotp/hud';
import { useMapAround, usePlaceName } from '@app/game/map-view';
import type { MapSignGroup } from '@app/game/map-view';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import type { HudMapView } from '../../../compounds/HudMap';
import { minimapSource } from './minimap-source';

interface Minimap { scope: Record<string, number>; around: HudMapView | null; placeName: string }

const useMinimap = (): Minimap => {
  const settings = useHudSettingsStore((s) => s.minimap);
  const byTouch = useTouchProfileActive();
  const isOutside = useGameUIStore((s) => !s.map.isIndoors);
  const inDungeon = useGameUIStore((s) => s.map.isIndoors && s.map.palaceIndex < 0xff);
  const placeName = usePlaceName();
  const source = useMemo(
    () => minimapSource(settings, { byTouch, isOutside, inDungeon }), [byTouch, inDungeon, isOutside, settings],
  );
  const signs = useMemo(
    () => new Set(settings.minimapSigns.filter((sign): sign is MapSignGroup => sign !== 'name')), [settings.minimapSigns],
  );
  const around = useMapAround(source.shown > 0, signs, settings.minimapTurns);

  return useMemo(() => ({ scope: hudMapScope(source), around, placeName }), [around, placeName, source]);
};

export { useMinimap };
