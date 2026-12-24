/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { store } from '@rotp/game-core';
import { DEFAULT_LAYOUT } from '@rotp/hud';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const uses = (scheme: unknown, layoutId: string): boolean =>
  isRecord(scheme) && isRecord(scheme.modern) && scheme.modern.layoutId === layoutId;

const moved = (scheme: unknown, layoutId: string): unknown =>
  (isRecord(scheme) && isRecord(scheme.modern) ? { ...scheme, modern: { ...scheme.modern, layoutId } } : scheme);

const repointHudLayout = async (
  files: FileStore, profileId: string, from: string, to: string | null,
): Promise<boolean> => {
  const schemes = await store.readInputProfiles(files, profileId);
  if (!schemes.some((scheme) => uses(scheme, from))) return false;
  const target = to ?? DEFAULT_LAYOUT.id;
  await store.writeInputProfiles(files, profileId, schemes.map((scheme) => (uses(scheme, from) ? moved(scheme, target) : scheme)));
  return true;
};

export { repointHudLayout };
