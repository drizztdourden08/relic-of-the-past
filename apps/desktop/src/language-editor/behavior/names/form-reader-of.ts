/* @layer renderer-components @kind logic */
import { MENU_FORM, menuReader } from '@rotp/languages';
import type { GlyphReader } from '@rotp/languages';

const formReaderOf = (form: string, reader: GlyphReader | null): GlyphReader | null => (
  form === MENU_FORM ? menuReader : reader
);

export { formReaderOf };
