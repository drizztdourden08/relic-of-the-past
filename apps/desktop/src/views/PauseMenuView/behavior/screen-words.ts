/* @layer renderer-hud @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { PauseScreenWords } from '../PauseMenuView.type';

const screenWords = (t: I18n['t']): PauseScreenWords => ({
  tabs: [
    { id: 'items', label: t('views-game-layer:pause.tab.items') },
    { id: 'gear', label: t('views-game-layer:pause.tab.gear') },
    { id: 'status', label: t('views-game-layer:pause.tab.status') },
  ],
  gear: {
    sword: t('views-game-layer:pause.gear.sword'),
    shield: t('views-game-layer:pause.gear.shield'),
    mail: t('views-game-layer:pause.gear.mail'),
    bow: t('views-game-layer:pause.gear.bow'),
    passive: t('views-game-layer:pause.gear.passive'),
  },
  hints: {
    assign: t('views-game-layer:pause.hint.assign'),
    refuse: t('views-game-layer:pause.hint.refuse'),
    gear: t('views-game-layer:pause.hint.gear'),
    assignBlade: t('views-game-layer:pause.hint.assignBlade'),
    assignAction: t('views-game-layer:pause.hint.assignAction'),
    choose: t('views-game-layer:pause.hint.choose'),
  },
  legend: {
    screen: t('views-game-layer:pause.legend.screen'),
    move: t('views-game-layer:pause.legend.move'),
    cancel: t('views-game-layer:pause.legend.back'),
    close: t('views-game-layer:pause.legend.close'),
    choose: t('views-game-layer:pause.legend.choose'),
    equip: t('views-game-layer:pause.legend.equip'),
    unequip: t('views-game-layer:pause.legend.remove'),
    exit: t('views-game-layer:pause.legend.activate'),
    stop: t('views-game-layer:pause.legend.cancel'),
  },
  status: {
    rows: {
      life: t('views-game-layer:pause.status.life'),
      pieces: t('views-game-layer:pause.status.pieces'),
      magic: t('views-game-layer:pause.status.magic'),
      pendants: t('views-game-layer:pause.status.pendants'),
      crystals: t('views-game-layer:pause.status.crystals'),
      'four-sword': t('views-game-layer:pause.status.four-sword'),
      dungeon: t('views-game-layer:pause.status.dungeon'),
    },
    actions: {
      continue: t('views-game-layer:pause.action.continue'),
      'save-quit': t('views-game-layer:pause.action.saveQuit'),
    },
  },
});

export { screenWords };
