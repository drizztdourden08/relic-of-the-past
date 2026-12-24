/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { WordsMode } from '@app/hud-layout-editing/words-text';

const WORDS_MODES: readonly { value: WordsMode; label: Message }[] = [
  { value: 'one', label: msg('hud-editor:words.mode.one') },
  { value: 'each', label: msg('hud-editor:words.mode.each') },
  { value: 'key', label: msg('hud-editor:words.mode.key') },
];

const WORDS_LANGUAGES = ['en', 'de', 'es', 'fr', 'it', 'ja', 'nl', 'pl', 'pt', 'sv'];
const KEY_SAMPLE = 'hud:schema.menu.shell';

export { KEY_SAMPLE, WORDS_LANGUAGES, WORDS_MODES };
