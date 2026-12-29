/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import { knownLogSecrets } from './known-log-secrets';
import { LOG_SECRET_PATTERNS } from './log-secrets.constants';
import { maskRaceSeed } from './mask-race-seed';

const wholeWord = (secret: string): RegExp => {
  const literal = secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])`, 'giu');
};

const maskLogLine = (line: string): string => {
  const hidden = textOf(msg('views-game-layer:streamer.hidden'));
  return [...LOG_SECRET_PATTERNS, ...knownLogSecrets().map(wholeWord)].reduce((out, pattern) => out.replace(pattern, () => hidden), maskRaceSeed(line));
};

export { maskLogLine };
