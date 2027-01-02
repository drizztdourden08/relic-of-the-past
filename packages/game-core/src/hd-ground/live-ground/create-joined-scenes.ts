/* @layer bridge-wasm @kind logic */
import { joinsLands } from '../../fluid/place-tiles';
import { joinsRooms } from '../../shadow-casting/live-scene/joined-rooms';
import type { GroundScene } from '../ground-renderer';
import { NO_SHADE, shadeAt } from '../ground-shade';
import { createJoinedGround } from './create-joined-ground';
import { createJoinedRoomGround } from './create-joined-room-ground';
import type { GroundLives, GroundLook, JoinedScenes } from './live-ground.type';

const createJoinedScenes = ({ store, cuts, lifeAt, spikesAt, bladesAt }: GroundLives): JoinedScenes => {
  const lands = createJoinedGround(store), rooms = createJoinedRoomGround();

  const rest = (): void => {
    lands.rest();
    rooms.rest();
  };

  const shared = (wanted: GroundLook): Omit<GroundScene, 'shade' | 'spikes' | 'blades'> => {
    const { core: { mask }, colors, isStill, left, top, time } = wanted;
    return { shown: [], ahead: [], isUnseen: false, mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted) };
  };

  const outside = (wanted: GroundLook): GroundScene => {
    const { core: { area }, hasShades, project, hour, time } = wanted, { joined, cut, home } = lands.follow(wanted);
    cuts.add(cut, home, time);
    return { ...shared(wanted), joined, spikes: null, blades: null, shade: hasShades ? shadeAt(project, area, hour) : NO_SHADE };
  };

  const inside = (wanted: GroundLook, key: number): GroundScene => {
    const joined = rooms.follow(wanted), { parts } = joined;
    return { ...shared(wanted), joined, exit: lands.warmExit(wanted), shade: NO_SHADE, spikes: spikesAt(wanted, parts), blades: bladesAt(wanted, parts.find((part) => part.key === key)) };
  };

  return {
    rest,
    prepare: (wanted) => ({ ...shared(wanted), joined: lands.follow(wanted).joined, isPreparing: true, shade: NO_SHADE, spikes: null, blades: null }),
    follow: (wanted, { isRoom, key }) => {
      if (isRoom && joinsRooms()) return inside(wanted, key);
      if (!isRoom && joinsLands(wanted.core.mainModule, lands.isShown())) return outside(wanted);
      rest();
      return null;
    },
  };
};

export { createJoinedScenes };
