/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const FAILURE_TEXTS: Readonly<Record<string, Message>> = {
  'auth-failed': msg('race-lobby:failure.auth-failed'),
  'build-failed': msg('race-lobby:failure.build-failed'),
  'build-unknown': msg('race-lobby:failure.build-unknown'),
  'connection-failed': msg('race-lobby:failure.connection-failed'),
  'connection-lost': msg('race-lobby:failure.connection-lost'),
  'game-mismatch': msg('race-lobby:failure.game-mismatch'),
  'lobby-closed': msg('race-lobby:failure.lobby-closed'),
  'lobby-full': msg('race-lobby:failure.lobby-full'),
  'lobby-locked': msg('race-lobby:failure.lobby-locked'),
  'lobby-not-found': msg('race-lobby:failure.lobby-not-found'),
  'open-refused': msg('race-lobby:failure.open-refused'),
  'password-needed': msg('race-lobby:failure.password-needed'),
  'password-wrong': msg('race-lobby:failure.password-wrong'),
  'protocol-unsupported': msg('race-lobby:failure.protocol-unsupported'),
  'rate-limited': msg('race-lobby:failure.rate-limited'),
  'setup-refused': msg('race-lobby:failure.setup-refused'),
  refused: msg('race-lobby:failure.refused'),
};

const UNREACHED: ReadonlySet<string> = new Set(['connection-failed', 'connection-lost']);

export { FAILURE_TEXTS, UNREACHED };
