/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { RACE_MODE_KEY, roomPackets, roomRulesOf, roomSlotOf, RULES_UNKNOWN } from '@rotp/race-lobby';
import type { RoomPacket, RoomRules } from '@rotp/race-lobby';
import { useRaceRoomStore } from '@app/stores/race-room-store';
import { followRoomCountdown } from './follow-room-countdown';
import { isRoomRace } from './is-room-race';
import { roomVoice } from './room-voice';

const watchRaceRoom = (send: (text: string) => void) => {
  const { active } = useProfilesStore.getState();
  if (active === null || !isRoomRace(active)) return null;
  const seen: { rules: RoomRules; isOwn: boolean } = { rules: RULES_UNKNOWN, isOwn: false };

  const enter = (): void => {
    seen.isOwn = true;
    roomVoice.listenTo(send);
    send(JSON.stringify([{ cmd: 'Get', keys: [RACE_MODE_KEY] }]));
  };
  const read = (packet: RoomPacket): void => {
    seen.rules = roomRulesOf(seen.rules, packet);
    if (packet.cmd === 'Connected' && roomSlotOf(packet) === active.randomizer?.slotName) enter();
    if (!seen.isOwn) return;
    useRaceRoomStore.setState({ rules: seen.rules });
    followRoomCountdown(packet, Date.now());
  };
  return (text: string): void => roomPackets(text).forEach(read);
};

export { watchRaceRoom };
