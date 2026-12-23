/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { requireHostApi, useT, useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { failedDocumentReason } from './failed-document-reason';

const FAILED_TOAST_MS = 12000;

const useFailedDocuments = (): void => {
  const t = useT();
  const text = useText();

  useEffect(() => {
    const show = async (): Promise<void> => {
      for (const failed of await requireHostApi().takeFailedDocuments()) {
        const message = t('hud-editor:packs.open-failed', { name: failed.file, reason: text(failedDocumentReason(failed)) });
        toast({ id: `document-failed:${failed.file}`, message, variant: 'danger', duration: FAILED_TOAST_MS });
      }
    };
    void show();
    return requireHostApi().onDocumentFailed(() => { void show(); });
  }, [t, text]);
};

export { useFailedDocuments };
