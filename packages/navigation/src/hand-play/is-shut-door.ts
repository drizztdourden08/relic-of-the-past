/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { EXIT_DOOR_ORIGIN } from './hand-play.constants';

const isShutDoor = ({ origin }: ScreenCrossing, { opened }: SimDoor): boolean => !opened && origin !== EXIT_DOOR_ORIGIN;

export { isShutDoor };
