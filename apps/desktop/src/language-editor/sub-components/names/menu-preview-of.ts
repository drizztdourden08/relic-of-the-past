/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MenuFit } from '@rotp/languages';
import { FIT_TONES, fitStatusText } from '../../behavior/names';
import type { MenuPreview } from './names-pane.type';

const menuPreviewOf = (t: I18n['t'], fit: MenuFit | null): MenuPreview => {
  if (fit === null) return { menuLines: null, menuStatus: null, menuTone: 'neutral' };
  return {
    menuLines: fit.lines,
    menuStatus: fitStatusText(t, fit.status, fit.detail ?? null),
    menuTone: FIT_TONES[fit.status],
  };
};

export { menuPreviewOf };
