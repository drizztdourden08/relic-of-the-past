/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { ModRow } from '@app/compounds/ModRow';
import type { FoundModRowProps } from '../ModsPage.type';
import { stopText } from '../behavior/stop-text';

const FoundModRow = (props: FoundModRowProps) => {
  const { mod, stop, on, disabled, onToggle } = props;
  const t = useT();
  const text = useText();
  const { id, manifest } = mod;
  const { name, author, version, level, description, adds } = manifest;
  const change = useCallback((next: boolean) => onToggle(id, next), [id, onToggle]);
  const parts = [
    ...(adds.settings.length > 0 ? [t('mods:adds.settings', { count: adds.settings.length })] : []),
    ...(adds.pages.length > 0 ? [t('mods:adds.pages', { count: adds.pages.length })] : []),
  ];

  return (
    <ModRow
      name={name}
      byline={t('mods:by', { author, version })}
      level={t(`mods:level.${level}`)}
      levelNote={t(`mods:level.${level}.note`)}
      description={description}
      adds={parts.length === 0 ? null : t('mods:adds', { parts })}
      stop={stop === undefined ? null : text(stopText(stop))}
      on={on}
      disabled={disabled}
      onChange={change}
      switchLabel={t('mods:on')}
    />
  );
};

export { FoundModRow };
