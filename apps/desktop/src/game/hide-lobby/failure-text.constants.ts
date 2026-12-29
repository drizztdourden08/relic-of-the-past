/* @layer bridge-wasm @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const OWN_FAILURES: Readonly<Record<string, Message>> = {
  'name-taken': msg('hide-and-seek:lobby.name-taken'),
  'lobby-locked': msg('hide-and-seek:lobby.locked'),
  'open-refused': msg('hide-and-seek:lobby.open-refused'),
  'protocol-unsupported': msg('hide-and-seek:lobby.unsupported'),
  'setup-refused': msg('hide-and-seek:lobby.unsupported'),
};

export { OWN_FAILURES };
