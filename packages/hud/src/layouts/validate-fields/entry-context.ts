/* @layer shared-hud @kind logic */
import { hudMenuNamesFor } from '../../data/variables';
import type { ValueContext } from '../validate-value.type';

const entryContext = (context: ValueContext): ValueContext => (
  { ...context, insideRepeat: true, ...hudMenuNamesFor({ entry: true, choices: context.choices }) }
);

export { entryContext };
