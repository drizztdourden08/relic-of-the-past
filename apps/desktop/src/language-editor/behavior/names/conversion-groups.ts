/* @layer renderer-components @kind logic */
import type { ConversionGroup } from '@rotp/design/packs';
import type { NameMatch } from '@rotp/languages';
import { conversionRowsOf } from './conversion-rows';
import type { ConversionGroupsParams } from './conversion-rows.type';
import { nameEntryOf } from './name-entry-of';

const byName = (matches: NameMatch[]): Map<string, NameMatch[]> => {
  const groups = new Map<string, NameMatch[]>();
  for (const match of matches) {
    const group = groups.get(match.key);
    if (group) group.push(match);
    else groups.set(match.key, [match]);
  }
  return groups;
};

const conversionGroupsOf = (params: ConversionGroupsParams): ConversionGroup[] => {
  const { names, matches } = params;
  return [...byName(matches)].map(([key, mine]) => {
    const { value, declaration } = nameEntryOf(names.index, key);
    return {
      key,
      title: value?.base ?? declaration?.label ?? key,
      rows: conversionRowsOf({ ...params, matches: mine }),
    };
  }).sort((a, b) => a.title.localeCompare(b.title));
};

export { conversionGroupsOf };
