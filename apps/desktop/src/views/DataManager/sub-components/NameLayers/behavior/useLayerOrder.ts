/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { NamePackSummary } from '@rotp/languages';

const withPack = (order: readonly string[], packId: string): string[] => (
  order.includes(packId) ? [...order] : [...order, packId]
);

const useLayerOrder = (packId: string, packs: readonly NamePackSummary[]) => {
  const profiles = useProfilesStore((s) => s.profiles);
  const activeId = useProfilesStore((s) => s.active?.id ?? null);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const profile = useMemo(
    () => profiles.find((one) => one.id === (chosenId ?? activeId)) ?? profiles[0] ?? null,
    [profiles, chosenId, activeId],
  );
  const profileId = profile?.id;
  const savedKey = (profile?.namePacks ?? []).filter((id) => packs.some((pack) => pack.id === id)).join('\n');
  const saved = useMemo(() => (savedKey === '' ? [] : savedKey.split('\n')), [savedKey]);
  const [order, setOrder] = useState<string[]>(() => withPack(saved, packId));

  useEffect(() => { setOrder(withPack(saved, packId)); }, [saved, packId, profileId]);

  const add = useCallback((id: string) => setOrder((prev) => withPack(prev, id)), []);
  const remove = useCallback((id: string) => setOrder((prev) => prev.filter((one) => one !== id)), []);
  const raise = useCallback((id: string) => setOrder((prev) => {
    const at = prev.indexOf(id);
    if (at < 0 || at === prev.length - 1) return prev;
    const next = [...prev];
    next.splice(at, 1);
    next.splice(at + 1, 0, id);
    return next;
  }), []);

  const changed = saved.length !== order.length || saved.some((id, at) => order[at] !== id);

  return { profiles, profile, setProfileId: setChosenId, order, add, remove, raise, changed };
};

export { useLayerOrder };
