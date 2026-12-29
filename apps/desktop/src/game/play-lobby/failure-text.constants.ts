/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const OWN_FAILURES: Readonly<Record<string, Message>> = {
  'name-taken': msg('play-lobby:name-taken'),
  'lobby-locked': msg('play-lobby:locked'),
  'open-refused': msg('play-lobby:open-refused'),
  'protocol-unsupported': msg('play-lobby:unsupported'),
  'setup-refused': msg('play-lobby:unsupported'),
};

export { OWN_FAILURES };
