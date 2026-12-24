/* @layer renderer-components @kind logic */
import type { SampleValues } from './hidden-part.type';

const valuesText = (values: SampleValues): string =>
  Object.entries(values).map(([name, value]) => `${name} = ${value}`).join(', ');

export { valuesText };
