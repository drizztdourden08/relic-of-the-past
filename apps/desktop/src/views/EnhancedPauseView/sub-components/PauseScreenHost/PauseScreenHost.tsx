/* @layer renderer-hud @kind component */
import { PauseGearScreen } from '../../../../compounds/PauseGearScreen';
import { PauseItemsScreen } from '../../../../compounds/PauseItemsScreen';
import { PauseStatusScreen } from '../../../../compounds/PauseStatusScreen';
import { HudSprite } from '../../../../primitives/HudSprite';
import { PICKED_SPRITE_SIZE } from '../../EnhancedPauseView.constants';
import type { GearSection } from '../../../../compounds/PauseGearScreen';
import type { PauseScreenHostProps } from './PauseScreenHost.type';

const PauseScreenHost = (props: PauseScreenHostProps) => {
  const {
    screen, section, cursor, items, gear, dungeonItems, vitals, heartMode,
    hintLines, pickedSprite, passiveLabel, statusLabels, scale, spritesBase, onFocus, onConfirm,
  } = props;

  const picked = pickedSprite !== null;
  const liftedSize = PICKED_SPRITE_SIZE * scale;
  const lifted = pickedSprite
    ? <HudSprite src={`${spritesBase}${pickedSprite}.png`} width={liftedSize} height={liftedSize} scale={scale} />
    : null;

  if (screen === 'gear') {
    return (
      <PauseGearScreen
        ladders={gear.ladders}
        passives={gear.passives}
        passiveLabel={passiveLabel}
        section={section as GearSection}
        cursor={cursor}
        picked={picked}
        hintLines={hintLines}
        hero={lifted}
        scale={scale}
        spritesBase={spritesBase}
        onFocusTier={(next, at) => onFocus('gear', next, at)}
        onConfirm={onConfirm}
      />
    );
  }

  if (screen === 'status') {
    return (
      <PauseStatusScreen
        healthCurrent={vitals.healthCurrent}
        healthCapacity={vitals.healthCapacity}
        armor={vitals.armor}
        heartMode={heartMode}
        heartPieces={vitals.heartPieces}
        magic={vitals.magic}
        halfMagic={vitals.halfMagic}
        pendants={vitals.pendants}
        crystals={vitals.crystals}
        dungeonItems={dungeonItems}
        labels={statusLabels}
        cursor={cursor}
        scale={scale}
        spritesBase={spritesBase}
        onFocusAction={(at) => onFocus('status', 'actions', at)}
        onConfirm={onConfirm}
      />
    );
  }

  return (
    <PauseItemsScreen
      items={items.items}
      bottles={items.bottles}
      section={section === 'bottles' ? 'bottles' : ('items')}
      cursor={cursor}
      picked={picked}
      nameLines={items.nameLines}
      hintLines={hintLines}
      hero={lifted}
      scale={scale}
      spritesBase={spritesBase}
      onFocusCell={(next, at) => onFocus('items', next, at)}
    />
  );
};

export { PauseScreenHost };
