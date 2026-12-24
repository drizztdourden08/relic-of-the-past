/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { ConversionFormOption } from '@rotp/design/packs';
import { MENU_FORM } from '@rotp/languages';
import type { GrammarRules } from '@rotp/languages';
import { formLabelOf } from './form-label-of';

const useFormOptions = ({ forms }: GrammarRules): ConversionFormOption[] => {
  const textOf = useText();
  return useMemo(
    () => forms.filter((spec) => spec.id !== MENU_FORM).map((spec) => ({ value: spec.id, label: textOf(formLabelOf(spec)) })),
    [forms, textOf],
  );
};

export { useFormOptions };
