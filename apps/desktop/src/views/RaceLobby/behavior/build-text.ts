/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RaceLobbyState } from '@rotp/race-lobby';

const buildText = ({ build, buildCode }: RaceLobbyState['members'][number], t: I18n['t']): string =>
  (build === undefined ? buildCode : `${t(`race-lobby:build.${build}`)} ${buildCode}`);

export { buildText };
