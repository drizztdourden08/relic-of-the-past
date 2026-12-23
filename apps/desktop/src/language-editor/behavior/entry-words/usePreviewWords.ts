/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { PreviewWords } from '@rotp/design/packs';
import { previewWords } from './preview-words';

const usePreviewWords = (): PreviewWords => {
  const t = useT();
  return useMemo(() => previewWords(t), [t]);
};

export { usePreviewWords };
