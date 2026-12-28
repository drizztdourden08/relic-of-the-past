/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SelectGroup, SelectOption } from '@drizztdourden08/tessera/primitives';
import { DEFAULT_LIST_ID } from '@rotp/run-record';
import type { SplitList } from '@rotp/run-record';
import { splitEventOptions } from '@app/game/split-text';
import type { SplitEventGroup } from '@app/game/split-text';

const groupTitles = (t: I18n['t']): Record<SplitEventGroup, string> => ({
  prizes: t('widgets:timer.editor.group.prizes'),
  items: t('widgets:timer.editor.group.items'),
  story: t('widgets:timer.editor.group.story'),
  areas: t('widgets:timer.editor.group.areas'),
  fairies: t('widgets:timer.editor.group.fairies'),
  manual: t('widgets:timer.editor.group.manual'),
});

const eventGroups = (t: I18n['t']): SelectGroup[] => {
  const titles = groupTitles(t);
  const groups = new Map<SplitEventGroup, SelectOption[]>();
  splitEventOptions(t).forEach(({ event, group, label }) => {
    groups.set(group, [...(groups.get(group) ?? []), { value: event, label }]);
  });
  return [...groups.entries()].map(([group, options]) => ({ label: titles[group], options }));
};

const listLabel = (list: SplitList, t: I18n['t']): string => {
  if (list.name !== '') return list.name;
  return list.id === DEFAULT_LIST_ID ? t('widgets:timer.editor.defaultName') : list.id;
};

const listOptions = (lists: readonly SplitList[], t: I18n['t']): SelectOption[] =>
  lists.map((list) => ({ value: list.id, label: listLabel(list, t) }));

export { eventGroups, listLabel, listOptions };
