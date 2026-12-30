/* @layer renderer-app @kind logic */
import { raceText } from '@rotp/run-record';
import type { RacePlayerBlock } from '@rotp/randomizer';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { archipelagoYamlOf } from './archipelago-yaml-of';
import { DOCUMENT_BREAK } from './race-yaml-of.constants';

const raceYamlOf = ({ race, raceRoom }: Pick<Profile, 'race' | 'raceRoom'>, config: ProfileRandomizerConfig, appVersion: string) => {
  if (race === undefined || raceRoom === undefined) return archipelagoYamlOf(config, appVersion);
  const { form, players } = raceRoom;
  const block: RacePlayerBlock = { form, text: raceText(race) };
  const own = archipelagoYamlOf(config, appVersion, { race: block });
  const others = players.filter((name) => name !== own.slotName).map((slotName) => archipelagoYamlOf({ ...config, slotName }, appVersion, { race: block }).yaml);
  return { slotName: own.slotName, yaml: [own.yaml, ...others].join(DOCUMENT_BREAK) };
};

export { raceYamlOf };
