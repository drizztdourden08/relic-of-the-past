/* @layer renderer-hud @kind logic */
import { hudClockScope, hudMapScope, resolveValue } from '@rotp/hud';
import type { HudMapSource, HudNoticePlace, HudNotices } from '@rotp/hud';

const settledPlace = (place: HudNoticePlace, scope: Readonly<Record<string, number>>): HudNoticePlace => ({
  ...place,
  ...(place.insetX === undefined ? {} : { insetX: resolveValue(place.insetX, scope) }),
  ...(place.insetY === undefined ? {} : { insetY: resolveValue(place.insetY, scope) }),
});

const settledNotices = (notices: HudNotices, source: HudMapSource, hour: number | null): HudNotices => {
  const scope = { ...hudMapScope(source), ...hudClockScope(hour) };
  return {
    ...notices, place: settledPlace(notices.place, scope), banner: { ...notices.banner, place: settledPlace(notices.banner.place, scope) },
  };
};

export { settledNotices };
