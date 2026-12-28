/* @layer renderer-components @kind logic */
import type { NameGrammar } from '@rotp/languages';
import { GENDERS, NUMBERS } from '../NameValuesGrid.constants';

const withGender = (grammar: NameGrammar, picked: string): NameGrammar => {
  const { gender: _dropped, ...rest } = grammar;
  const gender = GENDERS.find((id) => id === picked);
  return gender === undefined ? rest : { ...rest, gender };
};

const withNumber = (grammar: NameGrammar, picked: string): NameGrammar => {
  const { number: _dropped, ...rest } = grammar;
  const number = NUMBERS.find((id) => id === picked);
  return number === undefined ? rest : { ...rest, number };
};

const withElides = (grammar: NameGrammar, elides: boolean): NameGrammar => {
  const { elides: _dropped, ...rest } = grammar;
  return elides ? { ...rest, elides } : rest;
};

const grammarWith = { gender: withGender, number: withNumber, elides: withElides };

export { grammarWith };
