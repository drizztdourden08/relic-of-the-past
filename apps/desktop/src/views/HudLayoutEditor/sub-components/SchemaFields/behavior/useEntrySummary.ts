/* @layer renderer-components @kind hook */
import { HUD_LISTS, HUD_TABLES, actionOf } from '@rotp/hud';
import { useText } from '@drizztdourden08/brock-react';
import { isBag } from '@app/hud-layout-editing/field-values';
import { isWords, useSayWords } from '@app/hud-layout-editing/words-text';
import { SUMMARY_PARTS } from './summary.constants';
import type { HudField, HudTableName } from '@rotp/hud';
import type { FieldBag } from '@app/hud-layout-editing/field-values';

const useEntrySummary = (): (table: HudTableName, bag: FieldBag) => string => {
  const text = useText();
  const say = useSayWords();

  const partOf = (field: HudField, value: unknown): string => {
    const choices = field.type === 'list-ref' ? HUD_LISTS : field.choices;
    const chosen = choices?.find((choice) => choice.value === value);
    if (chosen) return text(chosen.label);
    if (field.type === 'action' && isBag(value)) {
      const action = actionOf(value.do);
      return action ? text(action.label) : '';
    }
    const numbers = [value].flat();
    if (numbers.every((one) => typeof one === 'number')) return numbers.join(', ');
    return isWords(value) ? say(value) : '';
  };

  return (table, bag) => HUD_TABLES[table]
    .filter((field) => bag[field.name] !== undefined)
    .map((field) => partOf(field, bag[field.name]))
    .filter((part) => part !== '')
    .slice(0, SUMMARY_PARTS)
    .join(', ');
};

export { useEntrySummary };
