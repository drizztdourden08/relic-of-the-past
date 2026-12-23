/* @layer renderer-components @kind logic */
import { layerNames, nameCatalog, rulesFor } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { NO_PACKS } from './set-names-of.constants';
import type { SetNames } from './set-names.type';

const setNamesOf = (set: Pick<LanguageSet, 'base' | 'nameVariables'>): SetNames => {
  const rules = rulesFor(set.base);
  const index = layerNames({ catalog: nameCatalog.all(), set, packs: NO_PACKS });
  const formIds = new Set<string>(rules.forms.map((form) => form.id));
  for (const entry of index.values()) {
    for (const layer of entry.layers) {
      for (const form of Object.keys(layer.value.forms ?? {})) formIds.add(form);
    }
  }
  return { index, rules, formIds };
};

export { setNamesOf };
