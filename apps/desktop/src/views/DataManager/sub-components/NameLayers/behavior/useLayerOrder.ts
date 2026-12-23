/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';

const withPack = (order: readonly string[], packId: string): string[] => (
  order.includes(packId) ? [...order] : [...order, packId]
);

const useLayerOrder = (packId: string) => {
  const profiles = useProfilesStore((s) => s.profiles);
  const activeId = useProfilesStore((s) => s.active?.id ?? null);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const profile = useMemo(
    () => profiles.find((one) => one.id === (chosenId ?? activeId)) ?? profiles[0] ?? null,
    [profiles, chosenId, activeId],
  );
  const saved = useMemo(() => profile?.namePacks ?? [], [profile]);
  const [order, setOrder] = useState<string[]>(() => withPack(saved, packId));

  useEffect(() => { setOrder(withPack(saved, packId)); }, [saved, packId]);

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

  const isOn = saved.includes(packId);

  return { profiles, profile, setProfileId: setChosenId, isOn, order, add, remove, raise, changed };
};

export { useLayerOrder };
