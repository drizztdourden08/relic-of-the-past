/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { ScrollArea, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { filterVariables } from '@rotp/design/packs';
import { NameShapePicker } from './NameShapePicker';
import { PopoverShell } from './PopoverShell';
import { VariableChoice } from './VariableChoice';
import { tokenForVariable } from './variable-token';
import { useNameShape } from './useNameShape';
import type { ChangeEvent, KeyboardEvent } from 'react';
import type { LegacyVariable as Variable } from '@rotp/languages';
import type { VariablePopoverProps } from './VariablePopover.type';
import './VariablePopover.css';

const VariablePopover = (props: VariablePopoverProps) => {
  const { label, language, variables, onInsert } = props;
  const t = useT();
  const [query, setQuery] = useState('');
  const { forms, casings, form, casing, shape, pickForm, pickCasing } = useNameShape(language);
  const rows = useMemo(
    () => filterVariables(variables, query).filter((variable) => variable.kind !== 'menu-name'),
    [variables, query],
  );

  const handleQuery = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.currentTarget.value);
  }, []);

  const handlePick = useCallback((variable: Variable) => {
    const token = tokenForVariable(variable, shape);
    if (token === null) return;
    onInsert([token]);
  }, [onInsert, shape]);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const first = rows[0];
    if (first !== undefined) handlePick(first);
  }, [rows, handlePick]);

  return (
    <PopoverShell label={label}>
      <TextInput
        className="variable-popover__filter"
        value={query}
        placeholder={t('language-editor:variable-popover.filter')}
        aria-label={t('language-editor:variable-popover.filter-label')}
        autoFocus
        onChange={handleQuery}
        onKeyDown={handleKeyDown}
      />
      <NameShapePicker
        label={t('language-editor:variable-popover.form')}
        options={forms}
        active={form}
        onPick={pickForm}
      />
      <NameShapePicker
        label={t('language-editor:variable-popover.casing')}
        options={casings}
        active={casing}
        onPick={pickCasing}
      />
      <ScrollArea className="variable-popover__list">
        {rows.length === 0 ? (
          <Text as="span" variant="caption" className="popover-shell__empty">{t('language-editor:variable-popover.empty')}</Text>
        ) : null}
        {rows.map((variable) => (
          <VariableChoice key={variable.key} variable={variable} onPick={handlePick} />
        ))}
      </ScrollArea>
    </PopoverShell>
  );
};

export { VariablePopover };
