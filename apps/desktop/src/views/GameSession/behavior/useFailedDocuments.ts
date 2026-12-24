/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { requireHostApi } from '@drizztdourden08/brock-react';
import { useFailedDocumentToast } from './useFailedDocumentToast';

const useFailedDocuments = (): void => {
  const showFailed = useFailedDocumentToast();

  useEffect(() => {
    const show = async (): Promise<void> => {
      for (const failed of await requireHostApi().takeFailedDocuments()) showFailed(failed);
    };
    void show();
    return requireHostApi().onDocumentFailed(() => { void show(); });
  }, [showFailed]);
};

export { useFailedDocuments };
