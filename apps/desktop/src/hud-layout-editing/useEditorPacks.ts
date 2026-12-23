/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { AUTO_PACK_ID } from '@rotp/input-mapping';
import type { EditorPacksInput } from './editor-packs.type';

const useEditorPacks = (input: EditorPacksInput) => {
  const t = useT();
  const { glyphs, packId, setGlyphPack } = input;

  const createPack = useCallback(async () => {
    const pack = await glyphs.createPack(t('hud-editing:glyph-pack.default-name', { n: glyphs.custom.length + 1 }));
    if (pack) setGlyphPack(pack.id);
  }, [glyphs, setGlyphPack, t]);

  const deletePack = useCallback(async (id: string) => {
    await glyphs.deletePack(id);
    if (packId === id) setGlyphPack(AUTO_PACK_ID);
  }, [glyphs, packId, setGlyphPack]);

  return { createPack, deletePack };
};

export { useEditorPacks };
