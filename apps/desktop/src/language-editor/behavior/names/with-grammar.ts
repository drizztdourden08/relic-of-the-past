/* @layer renderer-components @kind logic */
import type { NameGrammar, NameValue } from '@rotp/languages';

const withGrammar = (value: NameValue, grammar: NameGrammar): NameValue => {
  const { grammar: _dropped, ...rest } = value;
  return Object.keys(grammar).length === 0 ? rest : { ...rest, grammar };
};

export { withGrammar };
