/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { CATEGORY_ORDER, SPRITE_MANIFEST } from '@rotp/game-data';
import { useT } from '@drizztdourden08/brock-react';
import { SpritePicker } from '@app/compounds/SpritePicker';
import { useSpriteCategoryLabels } from '@app/hooks/sprite-category-labels';
import { spriteLabel, spriteUrl } from '@app/hud-layout-editing/node-art';
import { ReferenceField } from './ReferenceField';
import { SpriteExtractionNotice } from './SpriteExtractionNotice';
import type { FilePictureFieldProps } from './PictureField.type';

const FilePictureField = (props: FilePictureFieldProps) => {
  const t = useT();
  const categoryLabels = useSpriteCategoryLabels();
  const { file, onPick } = props;
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const name = file ? spriteLabel(file) : t('hud-editor:picture.none');

  return (
    <ReferenceField
      src={file ? spriteUrl(file) : undefined}
      placeholder="image"
      name={name}
      onOpen={() => setOpen(true)}
      anchorRef={anchorRef}
      aria-label={t('hud-editor:sprite-content.aria', { name })}
    >
      <SpritePicker
        open={open}
        anchorRef={anchorRef}
        sprites={SPRITE_MANIFEST}
        categories={CATEGORY_ORDER}
        categoryLabels={categoryLabels}
        spriteUrl={spriteUrl}
        onClose={() => setOpen(false)}
        onPick={onPick}
        notice={<SpriteExtractionNotice />}
      />
    </ReferenceField>
  );
};

export { FilePictureField };
