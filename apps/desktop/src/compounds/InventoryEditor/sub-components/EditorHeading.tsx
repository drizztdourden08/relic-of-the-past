/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PauseHeading } from '@app/composites/PauseHeading';
import { SNES_TILE } from '../InventoryEditor.constants';
import { editorHeading } from '../behavior/editor-heading';
import type { EditorHeadingProps } from '../InventoryEditor.type';

const EditorHeading = ({ name, tiles, cols, scale, spritesBase }: EditorHeadingProps) => {
  const t = useT();
  return (
    <PauseHeading name={name} tiles={tiles} word={editorHeading(name, t)} fit={cols * SNES_TILE} scale={scale} spritesBase={spritesBase} />
  );
};

export { EditorHeading };
