/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { RACE_MODE_KEY, roomPackets, roomRulesOf, RULES_UNKNOWN } from '@rotp/race-lobby';
import { useRaceRoomStore } from '@app/stores/race-room-store';
import { followRoomCountdown } from './follow-room-countdown';
import { isRoomRace } from './is-room-race';
import { roomVoice } from './room-voice';

const watchRaceRoom = (send: (text: string) => void) => {
  const { active } = useProfilesStore.getState();
  if (active === null || !isRoomRace(active)) return null;
  roomVoice.listenTo(send);
  useRaceRoomStore.setState({ rules: RULES_UNKNOWN, places: [] });
  return (text: string): void => {
    for (const packet of roomPackets(text)) {
      if (packet.cmd === 'Connected') send(JSON.stringify([{ cmd: 'Get', keys: [RACE_MODE_KEY] }]));
      useRaceRoomStore.setState(({ rules }) => ({ rules: roomRulesOf(rules, packet) }));
      followRoomCountdown(packet, Date.now());
    }
  };
};

export { watchRaceRoom };
