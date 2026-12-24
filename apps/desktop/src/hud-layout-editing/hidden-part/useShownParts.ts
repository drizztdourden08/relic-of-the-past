/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import type { HudLayout } from '@rotp/hud';
import type { PartSpot, ShownParts, ShownPlace, StageProbe } from './hidden-part.type';
import { sameSpot } from './same-spot';
import { withShown } from './with-shown';

const without = (places: readonly ShownPlace[], spot: PartSpot): ShownPlace[] =>
  places.filter((place) => !sameSpot(place, spot));

const useShownParts = (layout: HudLayout, key: string, probe: StageProbe): ShownParts => {
  const [held, setHeld] = useState<{ key: string; places: readonly ShownPlace[] }>({ key, places: [] });

  const kept = useMemo(() => {
    const places = held.key === key ? held.places : [];
    return places.filter((place) => !probe.isOpen(withShown(layout, without(places, place)), place));
  }, [held, key, layout, probe]);

  const show = useCallback(
    (place: ShownPlace) => setHeld({ key, places: [...without(kept, place), place] }),
    [kept, key],
  );
  const hide = useCallback((spot: PartSpot) => setHeld({ key, places: without(kept, spot) }), [kept, key]);
  const drawn = useMemo(() => withShown(layout, kept), [kept, layout]);

  return { layout: drawn, kept, show, hide };
};

export { useShownParts };
