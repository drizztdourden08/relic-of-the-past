/* @layer shared-together @kind logic */
import { BLOCK_BYTES, WHOLE_PARTS } from './enemies.constants';
import type { WholePart } from './enemies.type';
import { wholeMessage } from './whole-message';

const createWholeReader = () => {
  let parts: WholePart[] = [];

  return {
    hear: (bytes: Uint8Array): { frame: number; bytes: Uint8Array } | null => {
      const part = wholeMessage.unpack(bytes);
      if (part === null) return null;
      parts = [...parts.filter((known) => known.frame === part.frame && known.part !== part.part), part].sort((a, b) => a.part - b.part);
      const block = Uint8Array.from(parts.flatMap((known) => [...known.bytes]));
      return parts.length === WHOLE_PARTS && block.length === BLOCK_BYTES ? { frame: part.frame, bytes: block } : null;
    },
  };
};

export { createWholeReader };
