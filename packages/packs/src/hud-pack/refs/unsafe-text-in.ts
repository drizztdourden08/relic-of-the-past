/* @layer shared-storage @kind logic */
import { SPRITE_NAME_RE } from '@rotp/hub-contracts';
import { isUnsafeLabel } from './is-unsafe-label';
import { IMAGE_PATH_RE } from './layout-refs.constants';
import { layoutRefsOf } from './layout-refs-of';
import type { LayoutText } from './layout-refs.type';
import { textsOf } from './texts-of';
import { ADDRESS_RE, FORMULA_KEYS, STYLE_CODE_RE } from './unsafe-text.constants';

const isUnsafe = ({ key, value }: LayoutText): boolean =>
  STYLE_CODE_RE.test(value) || (FORMULA_KEYS.has(key) ? ADDRESS_RE.test(value) : isUnsafeLabel(value));

const unsafeTextIn = (layout: unknown): string | null => {
  const refs = layoutRefsOf(layout);
  return textsOf(layout).find(isUnsafe)?.value
    ?? refs.sprites.find((name) => !SPRITE_NAME_RE.test(name))
    ?? refs.images.find((path) => !IMAGE_PATH_RE.test(path))
    ?? null;
};

export { unsafeTextIn };
