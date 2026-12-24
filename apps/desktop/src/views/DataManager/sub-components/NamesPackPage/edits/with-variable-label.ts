/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';

const withVariableLabel = (pack: NamePack, key: string, label: string): NamePack => ({
  ...pack,
  declares: pack.declares.map((one) => (one.key === key ? { ...one, label } : one)),
});

export { withVariableLabel };
