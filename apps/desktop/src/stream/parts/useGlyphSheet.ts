/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import { GLYPH_SHEET_PATH } from '@rotp/stream-views';
import type { DialogContent } from '@app/views/DialogView/DialogView.type';
import { useStreamStore } from '../store/useStreamStore';
import { NO_WIDTHS } from '../stream.constants';

const useGlyphSheet = (): DialogContent['atlas'] => {
  const setup = useStreamStore((s) => s.setup);
  const [sheet, setSheet] = useState<DialogContent['atlas']>(null);

  useEffect(() => {
    if (!setup) return undefined;
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d')?.drawImage(image, 0, 0);
      setSheet({ canvas, widths: NO_WIDTHS, key: GLYPH_SHEET_PATH });
    };
    image.src = GLYPH_SHEET_PATH;
    return () => {
      image.onload = null;
    };
  }, [setup]);

  return sheet;
};

export { useGlyphSheet };
