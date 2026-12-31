/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ToldKind } from '@rotp/game-data';

const KIND_TEXT: Readonly<Record<ToldKind, Message>> = {
  important: msg('compounds:tracker.kind.important'),
  useful: msg('compounds:tracker.kind.useful'),
  other: msg('compounds:tracker.kind.other'),
};

export { KIND_TEXT };
