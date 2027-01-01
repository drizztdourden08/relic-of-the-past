/* @layer bridge-wasm @kind logic */
import { correctsSprites } from '../room-scene/corrects-sprites';
import { copyTiles } from '../../land-builder/copy-tiles';
import { requestRoomEdit } from '../room-scene/request-room-edit';
import { lightSwitches } from '../../light-switches';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreRoom } from '../core-frame';
import { roomSceneInSteps } from '../room-scene';
import type { RoomStep } from '../room-scene';
import { inAHurry } from './in-a-hurry';
import { keepScenes } from './keep-scenes';
import { LOOK_EVERY_FRAMES } from './live-scene.constants';
import type { Arrival, LiveFrame, RoomState, ShadowRenderer } from './live-scene.type';
import { lookAtFires } from './look-at-fires';
import { lostLamps } from './lost-lamps';
import { movedOn } from './moved-on';
import { roomScenes } from './room-scenes';
import { roomSources } from './room-sources';
import { sameRoom } from './same-room';
import { tilesReady } from './tiles-ready';

const hasNewParts = ({ hasLamps, hasFire, doorPosts }: RoomState): boolean => hasLamps !== lightSwitches.addedLamps || hasFire !== lightSwitches.realFire || doorPosts !== correctsSprites();

const goOn = (now: RoomState, step: RoomStep): void => {
  const made = step();
  if (typeof made === 'function') {
    now.coming = made;
    return;
  }
  const embers = now.flames === 1 ? lostLamps(now.scene, made.scene).map((lamp) => ({ lamp, since: now.lastTime })) : [];
  Object.assign(now, { ...made, embers, coming: null, lampMark: 0 });
};


const editIsCurrent = (now: RoomState, room: CoreRoom, words: Uint16Array): boolean =>
  !hasNewParts(now) && room.isDark === now.isDark && sameRoom(words, room.tiles().words);

const roomBuilder = (now: RoomState, renderer: Pick<ShadowRenderer, 'setScenes'>, arrival: Arrival): ((frame: LiveFrame, room: CoreRoom) => void) => {
  let pending: Uint16Array | null = null;
  let edited: Uint16Array | null = null;

  const build = (room: CoreRoom, project: ShadowCastingProject): void => {
    const tiles = room.tiles(), sources = roomSources(project, room);
    now.words = tiles.words.slice();
    now.colors = tiles.cgram.slice();
    now.isDark = room.isDark;
    now.hasLamps = lightSwitches.addedLamps;
    now.doorPosts = sources.correctsSprites;
    now.hasFire = lightSwitches.realFire;
    now.burnt = null;
    now.added = sources.added;
    if (!now.scene || typeof Worker === 'undefined') {
      now.coming = roomSceneInSteps({ ...tiles, words: now.words }, sources, now.base);
      return;
    }
    const snapshot = copyTiles(tiles), words = now.words;
    pending = words;
    void requestRoomEdit({ tiles: snapshot, sources, project: null }).catch(() => null).then((made) => {
      if (pending === words) pending = null;
      if (now.words !== words) return;
      edited = words;
      now.coming = made ? () => made : roomSceneInSteps(snapshot, sources, now.base);
    });
  };

  const look = ({ core, project }: LiveFrame, room: CoreRoom): void => {
    if (!tilesReady(now, core, room)) return;
    const isNew = !now.words || now.isDark !== room.isDark || hasNewParts(now);
    now.sinceLook += 1;
    if (!isNew && now.sinceLook < LOOK_EVERY_FRAMES) return;
    now.sinceLook = 0;
    if (isNew || !now.words || !sameRoom(now.words, room.tiles().words)) build(room, project);
  };

  const show = keepScenes(renderer);

  return (frame, room) => {
    if (now.index !== room.index) movedOn(now, room.index, arrival);
    if (edited) {
      if (edited === now.words && !editIsCurrent(now, room, edited)) {
        now.coming = null;
        now.words = null;
      }
      edited = null;
    }
    if (!now.coming && (!pending || pending !== now.words)) look(frame, room);
    lookAtFires(now, frame, room);
    inAHurry(arrival.isComing() || now.before !== null, () => {
      if (now.coming) goOn(now, now.coming);
      return now.coming !== null;
    });
    show(roomScenes(now));
  };
};

export { roomBuilder };
