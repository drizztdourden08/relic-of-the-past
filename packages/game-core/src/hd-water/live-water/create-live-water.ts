/* @layer bridge-wasm @kind logic */
import { isPreparing, joinsLands } from '../../fluid/place-tiles';
import { shoresInView } from '../../land-end';
import type { LandBuilder } from '../../land-builder';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { LOOK_EVERY_FRAMES } from '../../shadow-casting/live-scene/live-scene.constants';
import type { WaterPlace } from '../water-ground';
import { createLifeKeeper } from '../water-life';
import { shownWater } from '../water-parts';
import { joinsRooms } from '../../shadow-casting/live-scene/joined-rooms';
import { createJoinedWater } from './create-joined-water';
import { createRoomWaters } from './create-room-waters';
import { createWaterAhead } from './create-water-ahead';
import { isWaterLoading } from './is-water-loading';
import { ENTRY_PLANES } from './live-water.constants';
import type { JoinedPlaces, JoinedWater, KnownPlace, LiveWater, PlaceNow, PlaceTiles, WaterLook } from './live-water.type';
import { keepHeights } from './keep-heights';
import { placeNow } from './place-now';
import { sameList } from './same-list';
import { withHeights } from './with-heights';

const isSame = ({ submodule }: CoreLightFrame, here: KnownPlace, { words, classes }: PlaceTiles): boolean =>
  sameList(here.words, words) && (submodule !== 0 || sameList(here.classes, classes));

const hasColors = ({ core: { isFresh, mask }, colors }: WaterLook): boolean => isFresh && colors.entries.length === mask.width * mask.height * ENTRY_PLANES;

const createLiveWater = (builder: LandBuilder): LiveWater => {
  const keeper = createLifeKeeper(), ahead = createWaterAhead(builder), joined = createJoinedWater(), rooms = createRoomWaters();
  const now: { known: KnownPlace[]; sinceLook: number } = { known: [], sinceLook: 0 };

  const exit: { ground: ReturnType<JoinedWater['warmExit']> } = { ground: null };
  const aheadOf = (coming: JoinedPlaces['ahead']) => exit.ground ? [exit.ground, ...(coming ?? [])] : coming;
  const madeOf = ({ key, isRoom, home }: PlaceNow, found: PlaceTiles, here: KnownPlace | undefined): KnownPlace =>
    ahead.take(key, found) ?? { key, isRoom, home, words: found.words, classes: found.classes, grounds: isRoom ? found.grounds(here?.grounds) : keepHeights(found.grounds(), here), hasHeights: false };

  const look = ({ core, project }: WaterLook, place: PlaceNow): void => {
    const here = now.known.find(({ key }) => key === place.key);
    now.sinceLook += 1;
    if (isWaterLoading(core) || (here && now.sinceLook < LOOK_EVERY_FRAMES)) return;
    now.sinceLook = 0;
    const found = place.read();
    if (!found) return;
    const known = here && isSame(core, here, found) ? here : null;
    if (known?.hasHeights) return;
    now.known = [...now.known.filter((other) => other !== here).slice(-1), withHeights(known ?? madeOf(place, found, here), found.tiles, { project, builder })] ;
  };

  const places = ({ submodule }: CoreLightFrame, here: PlaceNow): WaterPlace[] => now.known.flatMap(({ key, isRoom, home, grounds }) => {
    if (isRoom !== here.isRoom || (key !== here.key && submodule === 0)) return [];
    return grounds.map((ground) => ({ ground, home, isRoom }));
  });

  const joinedNow = (wanted: WaterLook): JoinedPlaces | null => {
    const { core: { room, mainModule } } = wanted;
    if (room) {
      if (joinsRooms()) { exit.ground = joined.warmExit(wanted.core); return rooms.follow(room); }
      return null;
    }
    return (joinsLands(mainModule, joined.isShown()) || joined.takesExit(wanted.core.area)) ? joined.follow(wanted) : null;
  };

  const placesNow = (wanted: WaterLook, here: PlaceNow): JoinedPlaces => {
    joined.rest();
    look(wanted, here);
    ahead.look(wanted.core, wanted.project);
    return { places: places(wanted.core, here), ahead: ahead.grounds(), shores: wanted.core.lands };
  };

  return {
    exitGround: () => exit.ground,
    rest: () => {
      exit.ground = null; now.known = [];
      joined.rest();
      rooms.rest(); ahead.rest();
    },
    follow: (wanted: WaterLook) => {
      exit.ground = null;
      const { core, colors, drawnBox, goesOn, left, parts, top, time } = wanted;
      if (isPreparing()) {
        joined.prepare(core);
        return null;
      }
      const here = placeNow(core, [left + core.mask.width / 2, top + core.mask.height / 2]);
      if (!here || !hasColors(wanted)) return null;
      const { places: found, shores, ahead: coming } = joinedNow(wanted) ?? placesNow(wanted, here), shown = shownWater(parts, here.isRoom);
      if (found.length === 0 || !Object.values(shown).includes(true)) return null;
      const { data, width, height } = core.mask;
      const life = keeper.follow({ casts: core.casts, mask: data, entries: colors.entries, width, height, places: found, shown, left, top, time });
      return { area: core.area, ahead: aheadOf(coming), places: found, mask: core.mask, colors, life, shown, drawnBox, goesOn: goesOn && !here.isRoom, shores: here.isRoom ? [] : shoresInView(shores, [left, top]), left, top, time };
    },
  };
};

export { createLiveWater };
