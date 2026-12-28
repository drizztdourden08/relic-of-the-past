/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Checkbox, Field, Grid, Select } from '@drizztdourden08/tessera/primitives';
import { grammarWith } from '../behavior/grammar-with';
import { GENDERS, GRAMMAR_COLUMN_WIDTH, NUMBERS, UNSET } from '../NameValuesGrid.constants';
import type { NameGrammarFieldsProps } from '../NameValuesGrid.type';

const NameGrammarFields = (props: NameGrammarFieldsProps) => {
  const { grammar, facts, readOnly, words, onGrammarChange } = props;
  const genders = useMemo(() => [
    { value: UNSET, label: words.unset },
    ...GENDERS.map((id) => ({ value: id, label: words.genders[id] })),
  ], [words]);
  const numbers = useMemo(() => [
    { value: UNSET, label: words.unset },
    ...NUMBERS.map((id) => ({ value: id, label: words.numbers[id] })),
  ], [words]);
  const handleGender = useCallback((picked: string) => {
    onGrammarChange(grammarWith.gender(grammar, picked));
  }, [grammar, onGrammarChange]);
  const handleNumber = useCallback((picked: string) => {
    onGrammarChange(grammarWith.number(grammar, picked));
  }, [grammar, onGrammarChange]);
  const handleElides = useCallback((checked: boolean) => {
    onGrammarChange(grammarWith.elides(grammar, checked));
  }, [grammar, onGrammarChange]);

  if (facts.length === 0) return null;

  return (
    <>
      <Grid minColWidth={GRAMMAR_COLUMN_WIDTH} gap="sm">
        {facts.includes('gender') ? (
          <Field label={words.gender} width="full">
            <Select options={genders} value={grammar.gender ?? UNSET} disabled={readOnly} onChange={handleGender} />
          </Field>
        ) : null}
        {facts.includes('number') ? (
          <Field label={words.number} width="full">
            <Select options={numbers} value={grammar.number ?? UNSET} disabled={readOnly} onChange={handleNumber} />
          </Field>
        ) : null}
      </Grid>
      {facts.includes('elides') ? (
        <Checkbox checked={grammar.elides === true} label={words.elides} disabled={readOnly} onChange={handleElides} />
      ) : null}
    </>
  );
};

export { NameGrammarFields };
