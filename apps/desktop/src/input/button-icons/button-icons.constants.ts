/* @layer renderer-components @kind constants */
import { buttonPictureUrl } from '../tessera-pictures';
import { BUTTON_ICON_PATHS } from '@rotp/input-mapping';

const BUTTON_ICON_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(BUTTON_ICON_PATHS).map(([iconId, path]) => [iconId, buttonPictureUrl(path)]),
);

export { BUTTON_ICON_MAP };
