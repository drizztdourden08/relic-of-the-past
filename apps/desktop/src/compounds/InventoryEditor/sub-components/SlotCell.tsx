/* @layer renderer-components @kind component */
import { Box, Image, Pressable } from '@drizztdourden08/tessera/primitives';
import { useSlotHint } from '../behavior/useSlotHint';
import type { HintKind, SlotCellLook, SlotCellProps } from '../InventoryEditor.type';

const hintFor = (owned: boolean, menu: boolean, hasList: boolean): HintKind => {
  if (!hasList) return 'toggle';
  if (!owned) return 'give';
  return menu ? 'tiers' : 'toggle';
};

const classOf = ({ owned, menu, flash, marked }: SlotCellLook): string => [
  'inventory-editor__cell',
  owned ? 'inventory-editor__cell--owned' : 'inventory-editor__cell--ghost',
  menu && 'inventory-editor__cell--menu',
  flash && 'inventory-editor__cell--flash',
  marked && 'inventory-editor__cell--marked',
].filter(Boolean).join(' ');

const SlotCell = (props: SlotCellProps) => {
  const { size, height = size, owned, menu, ghost, title, style, onClick, onOpenList, onHover, children } = props;
  const hint = useSlotHint(title, hintFor(owned, menu, onOpenList !== undefined));

  return (
    <Pressable
      className={classOf(props)}
      style={{ width: size, height, ...style }}
      title={hint.nativeTitle}
      onClick={onClick}
      onContextMenu={onOpenList ? (e) => { e.preventDefault(); onOpenList(e); } : undefined}
      onMouseEnter={(e) => { onHover(true); hint.onMouseEnter(e); }}
      onMouseMove={hint.onMouseMove}
      onMouseLeave={() => { onHover(false); hint.onMouseLeave(); }}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
    >
      {children}
      {!owned && ghost && (
        <Image
          className="inventory-editor__ghost"
          src={ghost}
          alt=""
          draggable={false}
          width={size}
          height={height}
          fallback={<Box className="inventory-editor__ghost inventory-editor__ghost--missing" style={{ width: size, height }} />}
        />
      )}
    </Pressable>
  );
};

export { SlotCell };
