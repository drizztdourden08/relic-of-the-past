/* @layer bridge-wasm @kind logic */
import { weatherNow } from '../../hd-weather/weather-now';
import { lightRoomOf, lightsOfRoom } from '../../light-rooms';
import { lightSwitches } from '../../light-switches';
import type { CoreRoom } from '../core-frame';
import { nightShare } from '../day-cycle';
import { colorOf } from '../renderer/color-of';
import type { LightColor, RoomDay, RoomLook } from '../renderer/renderer.type';
import { hidesBeyond } from './hides-beyond';
import { isIris } from './is-iris';
import { DRY_STAGE, TORCH_LIFT } from './live-scene.constants';
import type { LiveFrame } from './live-scene.type';
import { mixedColor } from './mixed-color';
import { roomBase } from './room-base';
import { roomDay } from './room-day';

const roomLook = ({ project, core, time }: LiveFrame, room: CoreRoom, { hour, flames }: { hour: number; flames: number }): Omit<RoomLook, 'waterOver' | 'movedLamps' | 'slide'> & { daylight: number; openDay: RoomDay } => {
  const { day, dayStrength, night, nightStrength, nightAlone, corners, lampsByDay, lamps, windows } = roomBase(project.rooms, lightsOfRoom(room.index)?.place, lightRoomOf(room.index));
  const daylight = lightSwitches.roomWindows ? windows : 0, darkness = nightShare(hour), light = roomDay(project, hour, {
    isRaining: core.isRaining || core.stage < DRY_STAGE, gloom: weatherNow.at(time).shower.gloom,
  });
  const scaled = ([red, green, blue]: LightColor): LightColor => [red * daylight, green * daylight, blue * daylight];
  return {
    daylight, openDay: light, ambient: (1 - room.darkness) ** TORCH_LIFT, flames, plain: room.original, corners: lightSwitches.roomCorners ? corners : 1, lamps: lampsByDay * (1 - darkness) + lamps * darkness, fire: darkness, hidesBeyond: hidesBeyond(project.rooms.rooms[lightRoomOf(room.index)]), isClosing: isIris(core), day: { ...light, sun: scaled(light.sun), sky: scaled(light.sky) },
    base: mixedColor(colorOf(day, dayStrength), colorOf(night, nightAlone + (nightStrength - nightAlone) * flames), darkness),
  };
};

export { roomLook };
