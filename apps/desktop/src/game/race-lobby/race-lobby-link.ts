/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { sharedRaceOf } from '@rotp/race-lobby';
import type { RaceLobbyState, RaceSession } from '@rotp/race-lobby';
import { useRaceLobbyStore } from '@app/stores/race-lobby-store';
import { answerBuild } from './answer-build';
import { checkRaceHere } from './check-race-here';
import { NO_HOST_KEY } from './race-lobby.constants';
import { endRace } from '@app/game/run';
import { keepPlaces, saysFull } from './keep-places';
import { followRaceStart } from './follow-race-start';
import { raceJoinConfig } from './race-join-config';
import type { LiveLink } from './race-lobby.type';
import { raceLobbyPort } from './race-lobby-port';
import { raceReporter } from './race-reporter';
import { raceSignerOf } from './race-signer-of';

const live: LiveLink = { profileId: null, session: null, place: null, late: null, places: null };

const keepToken = (profileId: string, { token, forgetToken }: RaceLobbyState): void => {
  const { place } = live;
  const next = forgetToken ? undefined : token ?? undefined;
  if (place === null || place.token === next) return;
  live.place = { ...place, token: next };
  void getPlatform().raceKeys?.keepPlace(profileId, live.place);
};

const settleLate = ({ isHost, status, phase, lateJoin }: RaceLobbyState): void => {
  if (live.late === null || !isHost || status !== 'joined' || phase !== 'open') return;
  const { late } = live;
  live.late = null;
  if (late !== lateJoin) live.session?.host.allowLate(late);
};

const follow = (profileId: string) => (event: unknown, state: RaceLobbyState): void => {
  const { state: before, isFull } = useRaceLobbyStore.getState();
  useRaceLobbyStore.setState({ profileId, state, isFull: isFull || saysFull(event) });
  keepToken(profileId, state);
  followRaceStart(before, state);
  settleLate(state);
  keepPlaces(state, live);
  if (before?.results == null && state.results !== null) void endRace(profileId, state.results.endedAt - (state.clock?.offset ?? 0));
  raceReporter.tell();
};

const disconnect = (): void => {
  live.session?.close();
  Object.assign(live, { profileId: null, session: null, place: null, late: null, places: null });
  raceReporter.stop();
  useRaceLobbyStore.setState({ profileId: null, state: null, isFull: false });
};

const connect = async ({ id, race, raceLobby, romFile }: Profile): Promise<void> => {
  disconnect();
  if (race === undefined || raceLobby === undefined) return;
  live.profileId = id;
  const place = await getPlatform().raceKeys?.readPlace(id) ?? null;
  if (raceLobby.role === 'host' && place === null) {
    if (live.profileId === id) useRaceLobbyStore.setState({ profileId: id, state: NO_HOST_KEY });
    return;
  }
  const config = await raceJoinConfig({
    server: raceLobby.server,
    displayName: raceLobby.playerName,
    lobby: place === null ? { code: raceLobby.code } : { joinToken: place.joinToken },
    hostToken: place?.hostToken,
    token: place?.token ?? null,
    ...(raceLobby.role === 'host' ? { setupData: sharedRaceOf(race).data } : {}),
  });
  const identity = await raceSignerOf(id);
  if (live.profileId !== id) return;
  live.place = place;
  live.late = raceLobby.choices.late;
  live.places = raceLobby.choices.places ?? null;
  live.session = raceLobbyPort.join(config, { identity, checkSetup: checkRaceHere(romFile), answerBuild: answerBuild() });
  live.session.subscribe(follow(id));
  useRaceLobbyStore.setState({ profileId: id, state: live.session.state });
  raceReporter.start(id, live.session);
};

const raceLobbyLink = { connect, disconnect, session: (): RaceSession | null => live.session };

export { raceLobbyLink };
