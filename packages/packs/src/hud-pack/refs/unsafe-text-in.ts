/* @layer shared-storage @kind logic */
import { SPRITE_NAME_RE } from '@rotp/hub-contracts';
import { IMAGE_PATH_RE, UNSAFE_TEXT_RE } from './layout-refs.constants';
import { layoutRefsOf } from './layout-refs-of';
import { textsOf } from './texts-of';

const unsafeTextIn = (layout: unknown): string | null => {
  const refs = layoutRefsOf(layout);
  return textsOf(layout).find(({ value }) => UNSAFE_TEXT_RE.test(value))?.value
    ?? refs.sprites.find((name) => !SPRITE_NAME_RE.test(name))
    ?? refs.images.find((path) => !IMAGE_PATH_RE.test(path))
    ?? null;
};

export { unsafeTextIn };
