/* @layer renderer-hooks @kind logic */
import { useCallback, useState } from 'react';
import { getPlatform } from '@drizztdourden08/brock-react';
import { MAX_SPRITE_PREVIEWS } from '@rotp/hub-contracts';
import type { StudioPreview } from '../SpriteStudio.type';

const usePreviewList = () => {
  const [previews, setPreviews] = useState<StudioPreview[]>([]);

  const add = useCallback(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: ['png'] });
    if (picked) setPreviews((known) => [...known, { name: picked.name, bytes: picked.bytes }].slice(0, MAX_SPRITE_PREVIEWS));
  }, []);

  const remove = useCallback((name: string) => setPreviews((known) => known.filter((preview) => preview.name !== name)), []);

  return { previews, add, remove, full: previews.length >= MAX_SPRITE_PREVIEWS };
};

export { usePreviewList };
