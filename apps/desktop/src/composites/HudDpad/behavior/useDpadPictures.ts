/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import type { DpadGlyph } from '@rotp/input-mapping';
import { glyphUrlOf } from '@app/hud-layout-editing/glyph-art/glyph-url-of';
import type { DpadPictures } from '@app/hud/dpad-picture';
import { knownCapPicture, loadCapPicture } from '@app/hud/glyph-cap';

const useDpadPictures = ({ rest, arms }: DpadGlyph): DpadPictures | null => {
  const [, setLoaded] = useState<DpadGlyph['arms']>();

  useEffect(() => {
    const cancel = new AbortController();
    const load = [rest, ...Object.values(arms)].flatMap((source) => {
      const url = glyphUrlOf(source);
      return source && url !== undefined && knownCapPicture(url) === undefined ? [loadCapPicture(url, source.kind === 'built-in')] : [];
    });
    if (load.length === 0) return undefined;
    void Promise.all(load).then(() => {
      if (!cancel.signal.aborted) setLoaded(arms);
    });
    return () => cancel.abort();
  }, [arms, rest]);

  const known = (source: DpadGlyph['rest']) => {
    const url = glyphUrlOf(source);
    return url === undefined ? null : knownCapPicture(url);
  };
  const drawn = Object.entries(arms).map(([arm, source]) => [arm, known(source)] as const);
  const whole = known(rest);
  if (whole === undefined || drawn.some(([, picture]) => picture === undefined)) return null;
  return { rest: whole, arms: Object.fromEntries(drawn.flatMap(([arm, picture]) => (picture ? [[arm, picture]] : []))) };
};

export { useDpadPictures };
