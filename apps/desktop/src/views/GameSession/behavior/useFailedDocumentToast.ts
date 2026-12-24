/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import type { FailedDocument } from '@app/ipc';
import { failedDocumentReason } from './failed-document-reason';
import { FAILED_TOAST_MS } from './failed-document-toast.constants';

const useFailedDocumentToast = (): ((failed: FailedDocument) => void) => {
  const t = useT();
  const text = useText();

  return useCallback((failed: FailedDocument) => {
    const { file } = failed;
    const reason = text(failedDocumentReason(failed, text));
    const message = t('views-game-session:openFailed.message', { name: file, reason });
    toast({ id: `document-failed:${file}`, message, variant: 'danger', duration: FAILED_TOAST_MS });
  }, [t, text]);
};

export { useFailedDocumentToast };
