/* @layer packages @kind logic */
import type { RaceLobbyPort } from '../port/race-lobby-port.type';
import { joinRace } from './join-race';
import { openRace } from './open-race';
import type { OpenWire } from './stand-in.type';

const createStandIn = (openWire: OpenWire): RaceLobbyPort => ({ open: openRace(openWire), join: joinRace(openWire) });

export { createStandIn };
