/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { knownCapPicture, loadCapPicture } from '@app/hud/glyph-cap';
import type { CapPicture } from '@app/hud/glyph-cap';

const useCapPicture = (src: string | null, isOurs: boolean): CapPicture | null | undefined => {
  const [, setLoaded] = useState<string | null>(null);
  const known = src === null ? null : knownCapPicture(src);

  useEffect(() => {
    if (src === null || knownCapPicture(src) !== undefined) return undefined;
    const cancel = new AbortController();
    void loadCapPicture(src, isOurs).then(() => {
      if (!cancel.signal.aborted) setLoaded(src);
    });
    return () => cancel.abort();
  }, [isOurs, src]);

  return known;
};

export { useCapPicture };
