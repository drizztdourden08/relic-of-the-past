/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { BASE_FORM, MENU_FORM, rulesFor } from '@rotp/languages';
import { useT, useText } from '@drizztdourden08/brock-react';
import { formLabelOf } from '../../behavior/names/form-label-of';
import { AS_WRITTEN } from './name-shape.constants';
import type { NameShape, ShapeOption } from './VariablePopover.type';

const useNameShape = (language: string) => {
  const t = useT();
  const textOf = useText();
  const [form, setForm] = useState<string>(BASE_FORM);
  const [casing, setCasing] = useState<string>(AS_WRITTEN);

  const forms = useMemo<ShapeOption[]>(
    () => rulesFor(language).forms
      .filter((spec) => spec.id !== MENU_FORM)
      .map((spec) => ({ id: spec.id, label: textOf(formLabelOf(spec)) })),
    [language, textOf],
  );
  const casings = useMemo<ShapeOption[]>(() => [
    { id: AS_WRITTEN, label: t('language-editor:variable-popover.casing-none') },
    { id: 'title', label: t('language-editor:variable-popover.casing-title') },
    { id: 'upper', label: t('language-editor:variable-popover.casing-upper') },
  ], [t]);

  const shape = useMemo<NameShape>(
    () => ({ form, casing: casing === 'title' || casing === 'upper' ? casing : null }),
    [form, casing],
  );
  const pickForm = useCallback((id: string) => setForm(id), []);
  const pickCasing = useCallback((id: string) => setCasing(id), []);

  return { forms, casings, form, casing, shape, pickForm, pickCasing };
};

export { useNameShape };
