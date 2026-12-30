/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { useState } from 'react';
import { Pressable } from '@drizztdourden08/tessera/primitives';
import { PauseBorderBox } from '@app/primitives/PauseBorderBox';
import { PauseCrystalIcon } from '@app/composites/PauseCrystalIcon';
import { PausePendantIcon } from '@app/composites/PausePendantIcon';
import { CRYSTAL_SPOTS, CRYSTALS_FROM_PROGRESS, PENDANT_SPOTS, PROGRESS_PANEL, SNES_TILE } from '../InventoryEditor.constants';
import { SlotCell } from './SlotCell';
import { EditorHeading } from './EditorHeading';
import type { ProgressView, WritePanelProps } from '../InventoryEditor.type';

const noHover = (): void => undefined;

const ProgressEditor = ({ view: state, scale, spritesBase, write }: WritePanelProps) => {
  const t = useT();
  const text = useText();
  const { pendants, crystals, progressIndicator } = state;
  const [chosen, setChosen] = useState<ProgressView | null>(null);
  const tile = SNES_TILE * scale;
  const view: ProgressView = chosen ?? (progressIndicator >= CRYSTALS_FROM_PROGRESS ? 'crystals' : 'pendants');
  const other: ProgressView = view === 'pendants' ? 'crystals' : 'pendants';

  return (
    <PauseBorderBox color="yellow" cols={PROGRESS_PANEL.cols} rows={PROGRESS_PANEL.rows} scale={scale} spritesBase={spritesBase}>
      <Pressable className="inventory-editor__toggle" title={t('views-cheats:items.show', { view: other })} onClick={() => setChosen(other)}>
        <EditorHeading name={view} tiles={5} cols={PROGRESS_PANEL.cols} scale={scale} spritesBase={spritesBase} />
      </Pressable>

      {view === 'pendants' && PENDANT_SPOTS.map(({ bit, x, y, variant, name }) => {
        const held = (pendants & bit) !== 0;
        return (
          <SlotCell
            key={bit}
            size={tile * 2}
            owned={held}
            menu={false}
            ghost={`${spritesBase}pause-pendant-${variant}.png`}
            title={t('views-cheats:items.toggle', { name: text(name), action: held ? 'take' : 'give' })}
            style={{ position: 'absolute', left: tile * x, top: tile * y }}
            onClick={() => write({ op: 'progress', kind: 'pendants', value: pendants ^ bit })}
            onHover={noHover}
          >
            <PausePendantIcon variant={held ? variant : 'empty'} scale={scale} spritesBase={spritesBase} />
          </SlotCell>
        );
      })}

      {view === 'crystals' && CRYSTAL_SPOTS.map(({ x, y }, index) => {
        const bit = 1 << index;
        const held = (crystals & bit) !== 0;
        return (
          <SlotCell
            key={index}
            size={tile * 2}
            height={tile}
            owned={held}
            menu={false}
            ghost={`${spritesBase}pause-crystal-filled.png`}
            title={t('views-cheats:items.toggle', { name: t('views-cheats:items.crystal', { n: index + 1 }), action: held ? 'take' : 'give' })}
            style={{ position: 'absolute', left: tile * x, top: tile * y }}
            onClick={() => write({ op: 'progress', kind: 'crystals', value: crystals ^ bit })}
            onHover={noHover}
          >
            <PauseCrystalIcon filled={held} scale={scale} spritesBase={spritesBase} />
          </SlotCell>
        );
      })}
    </PauseBorderBox>
  );
};

export { ProgressEditor };
