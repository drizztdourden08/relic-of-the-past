/* @layer renderer-components @kind component */
import { SpritePicker } from '@app/compounds/SpritePicker';
import { ToolbarMenu } from './ToolbarMenu';
import { GlyphPickerGrid } from './GlyphPickerGrid';
import { SlotPickerPanel } from './SlotPickerPanel';
import { SpriteExtractionNotice } from './SpriteExtractionNotice';
import { TOOLBAR_ICONS } from '@app/hud-layout-editing/toolbar-menus';
import { newElement } from '@app/hud-layout-editing/new-node';
import type { InsertMenusProps } from './InsertMenus.type';
import { useT } from '@drizztdourden08/brock-react';
import { usePictureLibrary } from '@app/hud-layout-editing/picture-library';

const InsertMenus = (props: InsertMenusProps) => {
  const t = useT();
  const library = usePictureLibrary();
  const { insert, slotNumbers, glyphPacks, openKey, onToggle, onClose } = props;

  return (
    <>
      <ToolbarMenu icon={TOOLBAR_ICONS.glyph} label={t('hud-editor:insert-menus.label.glyph')} open={openKey === 'glyph'} onToggle={() => onToggle('glyph')} onClose={onClose}
        panel={(anchorRef) => (
          <GlyphPickerGrid
            open
            anchorRef={anchorRef}
            packs={glyphPacks}
            onClose={onClose}
            onPick={(picked) => insert(newElement({ type: 'glyph', ...picked }))}
          />
        )} />
      <ToolbarMenu icon={TOOLBAR_ICONS.slot} label={t('hud-editor:insert-menus.label.slot')} open={openKey === 'slot'} onToggle={() => onToggle('slot')} onClose={onClose}
        panel={(anchorRef) => (
          <SlotPickerPanel
            open
            anchorRef={anchorRef}
            slotNumbers={slotNumbers}
            onClose={onClose}
            onPickItem={(index) => insert(newElement({ type: 'slot', index }))}
            onPickGlyph={(index) => insert(newElement({ type: 'glyph', slot: index }))}
          />
        )} />
      <ToolbarMenu icon={TOOLBAR_ICONS.sprite} label={t('hud-editor:insert-menus.label.sprite')} open={openKey === 'sprite'} onToggle={() => onToggle('sprite')} onClose={onClose}
        panel={(anchorRef) => (
          <SpritePicker
            open
            anchorRef={anchorRef}
            {...library}
            onClose={onClose}
            onPick={(file) => insert(newElement({ type: 'sprite', file }))}
            notice={<SpriteExtractionNotice />}
          />
        )} />
    </>
  );
};

export { InsertMenus };
