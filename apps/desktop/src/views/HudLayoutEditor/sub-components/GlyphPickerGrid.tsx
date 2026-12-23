/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Anchored, Box, Image, Pressable, Select, Text } from '@drizztdourden08/tessera/primitives';
import { AUTO_PACK_ID, GENERIC_PACK_ID, findGlyphPack } from '@rotp/input-mapping';
import { GLYPH_POSITIONS } from '@app/hud-layout-editing/toolbar-menus';
import { glyphSourceFor, glyphUrlOf } from '@app/hud-layout-editing/glyph-art';
import type { HudGlyphPosition } from '@rotp/hud';
import { glyphPackLabel } from './glyph-pack-label';
import type { GlyphPickerGridProps } from './GlyphPickerGrid.type';
import { useT } from '@drizztdourden08/brock-react';

const GlyphPickerGrid = (props: GlyphPickerGridProps) => {
  const t = useT();
  const { open, anchorRef, packs, onClose, onPick } = props;
  const [packId, setPackId] = useState(AUTO_PACK_ID);

  const generic = useMemo(() => findGlyphPack(GENERIC_PACK_ID, packs), [packs]);
  const activePack = packId === AUTO_PACK_ID ? null : findGlyphPack(packId, packs);

  const tiles = useMemo(() => GLYPH_POSITIONS
    .map((pos) => ({ position: pos as HudGlyphPosition, source: glyphSourceFor(activePack, generic, pos as HudGlyphPosition) }))
    .filter((tile) => tile.source !== null), [activePack, generic]);

  if (!open) return null;

  return (
    <Anchored anchorRef={anchorRef} placement="bottom-start" layer="popover" className="sprite-picker" onDismiss={onClose}>
      <Box className="sprite-picker__filter">
        <Select
          size="sm"
          aria-label={t('hud-editor:glyph-pack-picker.aria.glyph-pack')}
          value={packId}
          options={[{ value: AUTO_PACK_ID, label: t('hud-editor:glyph-pack.auto') }, ...packs.map((pack) => ({ value: pack.id, label: glyphPackLabel(pack, t) }))]}
          onChange={setPackId}
        />
      </Box>
      <Box className="sprite-picker__tiles">
        {tiles.map((tile) => (
          <Pressable
            key={tile.position}
            className="sprite-picker__tile"
            title={tile.position}
            onClick={() => {
              onPick({ position: tile.position, ...(packId === AUTO_PACK_ID ? {} : { pack: packId }) });
              onClose();
            }}
          >
            <Image frame fit="contain" src={glyphUrlOf(tile.source)} alt={tile.position} className="sprite-picker__thumb" />
            <Text className="sprite-picker__label">{tile.position}</Text>
          </Pressable>
        ))}
      </Box>
    </Anchored>
  );
};

export { GlyphPickerGrid };
