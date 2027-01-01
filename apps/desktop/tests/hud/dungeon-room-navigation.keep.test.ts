/* @layer test @kind test */
import { describe, expect, it } from 'vitest';
import { FRESH_MENU, layoutById, layoutMenu, reduceMenu, resolvePress, withParts } from '@rotp/hud';
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import { defaultModernBindings, isBindingDown, schemeRuntime } from '@rotp/input-mapping';
import { menuControls } from '@app/input/menu-presses/menu-controls';
import type { HudMenuData, HudMenuEntry } from '@rotp/hud';

const room = (id: number, x: number, y: number): HudMenuEntry => ({
  id: `room-${id}`, numbers: { on_map: 1, owned: 1, here: Number(id === 2), map_left: x, map_top: y, map_wide: 8, map_tall: 8 },
  texts: { name: 'Room' },
});

describe('modern dungeon map navigation', { tags: ['critical'] }, () => {
  it('reserves both movement controls for menu navigation even when the D-pad owns a gameplay slot', () => {
    const bindings = defaultModernBindings([]);
    bindings.core.confirm = { type: 'gamepad-button', index: SDL_BUTTON.EAST };
    const binding = { type: 'gamepad-button', index: SDL_BUTTON.DPAD_LEFT } as const;
    const controls = menuControls({ bindings: { ...bindings, slots: [{ index: 1, label: 'Left', binding }] }, others: [], scheme: schemeRuntime.assignments }, true);
    const presses = (buttons: boolean[], axes: number[]) => controls.filter(control =>
      isBindingDown(control.binding, { keys: new Set(), pads: [{ buttons, axes }] }));
    const buttons: boolean[] = [], axes: number[] = [];
    buttons[SDL_BUTTON.DPAD_LEFT] = true;
    axes[SDL_AXIS.LEFT_X] = -1;
    expect(presses(buttons, [])).toMatchObject([{ slot: null, presses: ['left'] }]);
    expect(presses([], axes)).toMatchObject([{ slot: null, presses: ['left'] }]);
  });

  it.each(['modern', 'modern-stream'])('selects spatial rooms independently of camera and keeps floor and zoom controls in %s', id => {
    const document = layoutById(id);
    if (!document) throw new Error(id);
    const menu = withParts(document).menu;
    if (!menu) throw new Error(id);
    const data: HudMenuData = {
      numbers: { bird_asked: 0, map_ready: 1, map_floors: 2, map_x: 48, map_y: 48, map_width: 64, map_height: 64, map_zoom: 3 },
      texts: {}, lists: { 'map-rooms': [room(1, 0, 8), room(2, 8, 8), room(3, 8, 0), room(4, 16, 8)] },
    };
    const input = { data, size: { w: 400, h: 225 } };
    let state = { ...FRESH_MENU, open: true, path: ['log'], choices: { 'log-view': 1 } } as typeof FRESH_MENU;
    const view = () => layoutMenu(menu, state, input).view;
    expect(view().focused).toContain('#room-2');
    for (const [on, next] of [['left', 1], ['left', 1], ['right', 2], ['up', 3], ['down', 2], ['right', 4]] as const) {
      state = reduceMenu(state, { kind: 'press', on }, view()).state;
      expect(view().focused).toContain(`#room-${next}`);
    }
    for (const [on, action, by] of [
      ['map', 'step-floor', 1], ['face-left', 'step-floor', -1], ['trigger-left', 'step-zoom', -1],
      ['trigger-right', 'step-zoom', 1], ['shoulder-left', 'step-page', -1], ['shoulder-right', 'step-page', 1],
    ] as const) expect(resolvePress(on, state, view())?.press.act).toMatchObject({ do: action, by });
    state = reduceMenu(state, { kind: 'press', on: 'pause' }, view()).state;
    expect(state).toMatchObject({ open: true, path: ['inventory', 'tools'] });
    expect(reduceMenu(state, { kind: 'press', on: 'pause' }, view()).state.open).toBe(false);
  });
});
