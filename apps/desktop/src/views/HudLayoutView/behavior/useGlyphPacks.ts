/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { BUILT_IN_GLYPH_PACKS } from '@rotp/input-mapping';
import { allGlyphPacks, primeGlyphUrls } from '@app/hud/custom-glyph-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { log } from '@app/log-bus';
import type { GlyphPack } from '@rotp/input-mapping';

const useGlyphPacks = (): readonly GlyphPack[] => {
  const [packs, setPacks] = useState<readonly GlyphPack[]>(BUILT_IN_GLYPH_PACKS);
  const layoutId = useHudLayoutStore((s) => s.layoutId);
  const fedPacks = useFedCoreStore((s) => s.fed?.glyphPacks);
  const isFed = fedPacks !== undefined;

  useEffect(() => {
    if (isFed) return undefined;
    const cancel = new AbortController();
    void (async () => {
      try {
        const loaded = await allGlyphPacks();
        await primeGlyphUrls(loaded);
        if (!cancel.signal.aborted) setPacks(loaded);
      } catch (e: unknown) {
        log.error(`[hud] failed to load custom glyph packs: ${e instanceof Error ? e.message : String(e)}`);
      }
    })();
    return () => cancel.abort();
  }, [layoutId, isFed]);

  return fedPacks ?? packs;
};

export { useGlyphPacks };
