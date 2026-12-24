/* @layer renderer-components @kind logic */
import { MAX_STAGES_TRIED, MAX_VALUES_CHANGED, MAX_VALUES_TRIED } from './hidden-part.constants';
import type { SampleValues, ValueOption, ValueSearch } from './hidden-part.type';
import { passesTests } from './passes-tests';
import { valueOptions } from './value-options';

const withOneMore = (options: readonly ValueOption[], values: SampleValues): SampleValues[] => {
  const next = Math.max(-1, ...options.map(({ name }, at) => (name in values ? at : -1))) + 1;
  return options.slice(next).flatMap(
    ({ name, values: choices }) => choices.map((choice) => ({ ...values, [name]: choice })),
  );
};

const solveValues = (search: ValueSearch): SampleValues | null => {
  const { tests, scope, accepts } = search;
  const options = valueOptions(search);
  let tried: SampleValues[] = [{}];
  for (let changed = 0; changed < MAX_VALUES_CHANGED; changed += 1) {
    tried = tried.flatMap((values) => withOneMore(options, values)).slice(0, MAX_VALUES_TRIED);
    const found = tried
      .filter((values) => passesTests(tests, { ...scope, ...values }))
      .slice(0, MAX_STAGES_TRIED)
      .find(accepts);
    if (found) return found;
  }
  return null;
};

export { solveValues };
