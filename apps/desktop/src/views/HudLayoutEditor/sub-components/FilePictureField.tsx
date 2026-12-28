/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { SpritePicker } from '@app/compounds/SpritePicker';
import { spriteLabel, spriteUrl } from '@app/hud-layout-editing/node-art';
import { usePictureLibrary } from '@app/hud-layout-editing/picture-library';
import { ReferenceField } from './ReferenceField';
import { SpriteExtractionNotice } from './SpriteExtractionNotice';
import type { FilePictureFieldProps } from './PictureField.type';

const FilePictureField = (props: FilePictureFieldProps) => {
  const t = useT();
  const { file, onPick, drawingsOnly = false, label, hint } = props;
  const library = usePictureLibrary(drawingsOnly);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const name = file ? spriteLabel(file) : t('hud-editor:picture.none');

  return (
    <ReferenceField
      label={label}
      hint={hint}
      src={file ? spriteUrl(file) : undefined}
      placeholder="image"
      name={name}
      onOpen={() => setOpen(true)}
      anchorRef={anchorRef}
      aria-label={t('hud-editor:sprite-content.aria', { name })}
    >
      <SpritePicker
        {...library}
        open={open}
        anchorRef={anchorRef}
        onClose={() => setOpen(false)}
        onPick={onPick}
        notice={drawingsOnly ? undefined : <SpriteExtractionNotice />}
      />
    </ReferenceField>
  );
};

export { FilePictureField };
