/* @layer renderer-components @kind constants */
import { MENU_FORM } from '@rotp/languages';
import type { NameGrammar } from '@rotp/languages';
import type { NameFormRow } from '@rotp/design/packs';

const BASE_SHAPE = {};
const MENU_SHAPE = { form: MENU_FORM };
const NO_GRAMMAR: NameGrammar = {};
const NO_FORMS: NameFormRow[] = [];
const INLINE_REASON = 'inline';

export { BASE_SHAPE, INLINE_REASON, MENU_SHAPE, NO_FORMS, NO_GRAMMAR };
