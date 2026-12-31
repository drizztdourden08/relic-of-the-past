/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModStop } from '@app/stores/mods-store';

const stopText = (stop: ModStop): Text => {
  if (stop.kind === 'silent') return msg('mods:stop.silent');
  if (stop.kind === 'too-slow') return msg('mods:stop.too-slow');
  return stop.kind === 'fault' ? msg('mods:stop.fault', { detail: stop.detail }) : msg('mods:problem.unknown-page', { detail: stop.detail });
};

export { stopText };
