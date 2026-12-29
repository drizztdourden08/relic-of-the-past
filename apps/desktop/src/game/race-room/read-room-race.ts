/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { raceRefusalOf } from '@rotp/race-lobby';
import { parseRaceSetup } from '@rotp/run-record';
import { probeSlotData } from '@app/boot/launch-connect/probe-slot-data';
import { raceHereOf } from '@app/game/race-lobby/race-here-of';
import { refusalText } from '@app/game/race-lobby';
import type { FoundRoomRace, RoomTarget } from './race-room.type';

const readRoomRace = async ({ url, slot, password, romFile }: RoomTarget): Promise<FoundRoomRace> => {
  const probe = await probeSlotData({ url, slot, password });
  if (!probe.ok) return { ok: false, text: msg('race-lobby:room.unreachable', { reason: probe.error }) };
  const { slotData } = probe;
  const block = slotData.preRolled?.race;
  if (block === undefined) return { ok: false, text: msg('race-lobby:room.no-race') };
  const reading = parseRaceSetup(block.text);
  if (!reading.ok) return { ok: false, text: refusalText({ reason: 'unreadable' }) };
  const refusal = raceRefusalOf(reading.setup, await raceHereOf(romFile));
  if (refusal !== null) return { ok: false, text: refusalText(refusal) };
  return { ok: true, race: reading.setup, form: block.form, seed: slotData.seed ?? slot };
};

export { readRoomRace };
