/* @layer renderer-lib @kind hook */
import { useEffect, useState } from 'react';
import { log } from '@app/log-bus';
import { loadMapOf } from './load-map-of';
import { mapPlaceKey } from './map-place-key';
import type { MapFile, MapPlace } from './map-view.type';

const useMapFile = (place: MapPlace | null): MapFile | null => {
  const [loaded, setLoaded] = useState<{ key: string; file: MapFile } | null>(null);
  const key = place && mapPlaceKey(place);

  useEffect(() => {
    if (!place || key === null) return undefined;
    const wanted = { current: true };
    loadMapOf(place)
      .then((file) => { if (wanted.current) setLoaded({ key, file }); })
      .catch((error: unknown) => log.app(`The map of ${key} did not load: ${String(error)}`, 'warn'));
    return () => { wanted.current = false; };
  }, [key, place]);

  return loaded && loaded.key === key ? loaded.file : null;
};

export { useMapFile };
