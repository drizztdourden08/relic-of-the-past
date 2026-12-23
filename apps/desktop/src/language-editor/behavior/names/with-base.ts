/* @layer renderer-components @kind logic */
import type { NameValue } from '@rotp/languages';

const withBase = (value: NameValue, base: string): NameValue => ({ ...value, base });

export { withBase };
