/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProfileSlots, SlotLibraryParams } from '../SaveStudio.type';
import { readProfileSlots } from './read-profile-slots';
import { readSramImage } from './read-sram-image';

const useSlotLibrary = ({ profiles, isGameRunning, isLocked }: SlotLibraryParams) => {
  const [images, setImages] = useState<ReadonlyMap<string, Uint8Array | null> | null>(null);
  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => setVersion((current) => current + 1), []);

  useEffect(() => {
    let cancelled = false;
    Promise.all(profiles.map(async (profile) => [profile.id, await readSramImage(profile.id)] as const))
      .then((entries) => { if (!cancelled) setImages(new Map(entries)); })
      .catch(() => { if (!cancelled) setImages(new Map()); });
    return () => { cancelled = true; };
  }, [profiles, version, isGameRunning]);

  const groups = useMemo<ProfileSlots[]>(() => profiles.map((profile) => ({
    profile,
    locked: isLocked(profile.id),
    slots: readProfileSlots(images?.get(profile.id) ?? null),
  })), [profiles, images, isLocked]);

  return { groups, images, loading: images === null, version, refresh };
};

export { useSlotLibrary };
