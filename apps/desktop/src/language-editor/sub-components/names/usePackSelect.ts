/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { NamesView } from './names-pane.type';
import { NO_PACK, SEVERAL_PACKS } from './pack-select.constants';

const usePackSelect = (pack: NamesView['pack']) => {
  const { profiles, ids, choices, state, packed, choose } = pack;
  const t = useT();

  const options = useMemo(() => {
    const several = ids.length > 1
      ? [{ value: SEVERAL_PACKS, label: t('language-names:pack.several', { count: ids.length }) }]
      : [];
    return [
      { value: NO_PACK, label: t('language-names:pack.none') },
      ...several,
      ...(choices ?? []).map(({ id, title, covers }) => ({
        value: id,
        label: title,
        description: covers ? undefined : t('language-names:pack.not-covered'),
        disabled: !covers && !ids.includes(id),
      })),
    ];
  }, [ids, choices, t]);

  const value = ids.length > 1 ? SEVERAL_PACKS : (ids[0] ?? NO_PACK);
  const pick = useCallback((id: string) => {
    if (id !== SEVERAL_PACKS && id !== value) void choose(id === NO_PACK ? null : id);
  }, [choose, value]);

  const hint = useMemo(() => {
    if (state === 'busy') return t('language-names:pack.busy');
    if (profiles.length === 0) return t('language-names:pack.no-profile');
    if (ids.length === 0) return t('language-names:pack.hint');
    return t('language-names:pack.applied', { count: packed.size });
  }, [state, profiles, ids, packed, t]);

  return { options, value, pick, hint, empty: choices?.length === 0, disabled: state === 'busy' || profiles.length === 0 };
};

export { usePackSelect };
