/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { NeededFact } from './HudPacks.type';

const FIRST_VERSION = '1.0.0';
const FACT_MARK = ', ';

const NEEDED_FACTS: readonly { fact: NeededFact; label: Message }[] = [
  { fact: 'name', label: msg('hud-editor:packs.field.name') },
  { fact: 'author', label: msg('hud-editor:packs.field.author') },
  { fact: 'version', label: msg('hud-editor:packs.field.version') },
];

export { FACT_MARK, FIRST_VERSION, NEEDED_FACTS };
