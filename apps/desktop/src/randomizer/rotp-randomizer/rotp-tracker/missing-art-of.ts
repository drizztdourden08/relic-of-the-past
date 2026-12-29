/* @layer renderer-app @kind logic */
import { MISSING_SPRITE_SCHEME, SPRITE_SCHEME } from './missing-art-of.constants';

const missingArtOf = (url: string): string =>
  (url.startsWith(SPRITE_SCHEME) ? `${MISSING_SPRITE_SCHEME}${url.slice(SPRITE_SCHEME.length)}` : url);

export { missingArtOf };
