/* @layer bridge-wasm @kind logic */
import { joinsLands } from '../../fluid/place-tiles';
import type { LandBuilder } from '../../land-builder';
import type { CoreLightFrame } from '../core-frame';
import { createJoinedPlaces } from './create-joined-places';
import { createLivePlaces } from './create-live-places';
import { framePlaces } from './frame-places';
import { isSliding } from './is-sliding';
import { joinsRooms } from './joined-rooms';
import type { LiveOutside, ShadowRenderer } from './live-scene.type';

const createLiveOutside = (renderer: ShadowRenderer, builder: LandBuilder): LiveOutside => {
  const alone = createLivePlaces(renderer, builder), joined = createJoinedPlaces(renderer, builder);
  const isJoined = ({ mainModule }: CoreLightFrame): boolean => joinsLands(mainModule, joined.isThere());
  return {
    clear: () => {
      alone.clear();
      joined.clear();
    },
    lookAhead: ({ project, core }) => { if (!joinsRooms()) alone.lookAhead(project, core); },
    drop: joined.drop,
    isEmpty: () => alone.list().length === 0,
    isThere: (core) => (isJoined(core) ? joined.isThere() : alone.list().length > 0),
    places: (frame) => (isJoined(frame.core) ? joined.frame(frame) : framePlaces(alone.list(), frame)),
    follow: ({ project, core, view, time }, isWanted) => {
      if (isJoined(core)) {
        alone.clear();
        if (isWanted) joined.follow(project, core, view, time);
        return joined.isThere();
      }
      joined.clear();
      if (isWanted) alone.follow(project, core, time);
      return alone.isThere() || isSliding(core);
    },
  };
};

export { createLiveOutside };
