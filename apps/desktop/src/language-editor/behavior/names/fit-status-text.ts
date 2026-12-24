/* @layer renderer-components @kind logic */
import type { FitStatus } from '@rotp/languages';
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const statusLabel = (t: I18n['t'], status: FitStatus): string => {
  if (status === 'fits') return t('language-editor:fit.fits');
  if (status === 'rewrapped') return t('language-editor:fit.rewrapped');
  if (status === 'too-long') return t('language-editor:fit.too-long');
  return t('language-editor:fit.bad-glyph');
};

const fitStatusText = (t: I18n['t'], status: FitStatus, detail: string | null): string => {
  const label = statusLabel(t, status);
  return detail === null ? label : t('language-editor:fit.detail', { label, detail });
};

export { fitStatusText };
