/* @layer renderer-lib @kind logic */
import { hostBuildAnswer } from '@drizztdourden08/brock-randomizer/renderer';
import { getPlatform } from '@drizztdourden08/brock-react';
import { isHostedRace } from '@rotp/race-lobby';
import type { RaceLobbyState, RaceSession } from '@rotp/race-lobby';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import { useRaceLobbyStore } from '@app/stores/race-lobby-store';
import { checkRaceHere } from './check-race-here';
import { forgetLobbyCode } from './forget-lobby-code';
import { LOBBY_GONE, NO_HOST_KEY } from './race-lobby.constants';
import { endRace } from '@app/game/run';
import { noteSeenMarks } from '@app/game/race-proof';
import { keepPlaces } from './keep-places';
import { linkConfig } from './link-config';
import { saysFull } from './says-full';
import { followRaceStart } from './follow-race-start';
import type { LiveLink } from './race-lobby.type';
import { raceLobbyPort } from './race-lobby-port';
import { raceReporter } from './race-reporter';
import { raceSignerOf } from './race-signer-of';

const live: LiveLink = { profileId: null, session: null, place: null, late: null, places: null };

const keepToken = (profileId: string, { token, forgetToken }: RaceLobbyState): void => {
  const { place } = live;
  const next = forgetToken ? undefined : token ?? undefined;
  if (place?.token === next) return;
  live.place = { ...place, token: next };
  void getPlatform().raceKeys?.keepPlace(profileId, live.place);
};

const settleLate = ({ lobby, isHost, status, phase, lateJoin }: RaceLobbyState): void => {
  if (live.late === null || isHostedRace({ lobby }) || !isHost || status !== 'joined' || phase !== 'open') return;
  const { late } = live;
  live.late = null;
  if (late !== lateJoin) live.session?.host.allowLate(late);
};

const follow = (profileId: string) => (event: unknown, state: RaceLobbyState): void => {
  const { state: before, isFull } = useRaceLobbyStore.getState();
  useRaceLobbyStore.setState({ profileId, state, isFull: isFull || saysFull(event) });
  keepToken(profileId, state);
  forgetLobbyCode(profileId, state);
  followRaceStart(before, state);
  noteSeenMarks(state);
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

const readPlace = async (id: string): Promise<RacePlaceTokens | null> => await getPlatform().raceKeys?.readPlace(id) ?? null;

const showLostKey = (id: string): void => {
  if (live.profileId === id) useRaceLobbyStore.setState({ profileId: id, state: NO_HOST_KEY });
};

const open = (id: string, session: RaceSession): void => {
  live.session = session;
  session.subscribe(follow(id));
  useRaceLobbyStore.setState({ profileId: id, state: session.state });
  raceReporter.start(id, session);
};

const connect = async ({ id, race, raceLobby, romFile }: Profile): Promise<void> => {
  disconnect();
  if (race === undefined || raceLobby === undefined) return;
  live.profileId = id;
  const { role, choices, code } = raceLobby;
  if (code === '') {
    useRaceLobbyStore.setState({ profileId: id, state: LOBBY_GONE });
    return;
  }
  const place = await readPlace(id);
  if (role === 'host' && place === null) {
    showLostKey(id);
    return;
  }
  const config = await linkConfig(race, raceLobby, place);
  const identity = await raceSignerOf(id);
  if (live.profileId !== id) return;
  Object.assign(live, { place, late: choices.late, places: choices.places });
  open(id, raceLobbyPort.join(config, { code, identity, checkSetup: checkRaceHere(romFile), answerBuild: hostBuildAnswer() }));
};

const raceLobbyLink = { connect, disconnect, session: (): RaceSession | null => live.session };

export { raceLobbyLink };
