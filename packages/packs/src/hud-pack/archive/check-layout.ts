/* @layer shared-storage @kind logic */
import { tryLoadLayout } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { MAX_UNSAFE_DETAIL } from '../hud-pack.constants';
import { HudPackError } from '../problem/hud-pack-error';
import { unsafeTextIn } from '../refs/unsafe-text-in';

const checkLayout = (value: unknown): HudLayout => {
  const unsafe = unsafeTextIn(value);
  if (unsafe !== null) throw new HudPackError('unsafe', unsafe.slice(0, MAX_UNSAFE_DETAIL));
  const loaded = tryLoadLayout(value);
  if (!loaded.ok) throw new HudPackError('bad-layout', loaded.errors[0] ?? '');
  if (!loaded.doc.notices) throw new HudPackError('notices-missing');
  return loaded.doc;
};

export { checkLayout };
