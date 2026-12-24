/* @layer shared-storage @kind logic */
import { issueInEnglish, tryLoadLayout } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { MAX_UNSAFE_DETAIL } from '../hud-pack.constants';
import { HudPackError } from '../problem/hud-pack-error';
import { unsafeTextIn } from '../refs/unsafe-text-in';

const checkLayout = (value: unknown): HudLayout => {
  const unsafe = unsafeTextIn(value);
  if (unsafe !== null) throw new HudPackError('unsafe', unsafe.slice(0, MAX_UNSAFE_DETAIL));
  const loaded = tryLoadLayout(value);
  if (loaded.ok) return loaded.doc;
  const [issue] = loaded.errors;
  throw new HudPackError('bad-layout', issue ? issueInEnglish(issue) : '', issue);
};

export { checkLayout };
