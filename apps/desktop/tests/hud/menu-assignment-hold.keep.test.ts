/* @layer test @kind test */
import { describe, expect, it, vi } from 'vitest';
import { assignmentHold } from '@app/input/menu-presses/assignment-hold';
import type { MenuControl } from '@app/input/menu-presses/menu-presses.type';

const face: MenuControl = { slot: 2, presses: ['confirm'], binding: { type: 'none' } };
const trigger: MenuControl = { slot: 7, presses: ['trigger-right'], binding: { type: 'none' } };

describe('continuous menu button assignments', { tags: ['critical'] }, () => {
  it('commits the original target once at 500ms', () => {
    const onTap = vi.fn(), onAssigning = vi.fn();
    const hold = assignmentHold({ assignmentOf: () => 'assign/gear/sword/2', onTap, onAssigning });
    hold.start(face, 0);
    hold.step([face], 499);
    expect(onTap).not.toHaveBeenCalled();
    hold.step([face], 500);
    hold.step([face], 900);
    expect(onTap).toHaveBeenCalledTimes(1);
    expect(onTap).toHaveBeenCalledWith({ ...face, assignment: 'assign/gear/sword/2' });
    expect(onAssigning.mock.calls).toEqual([[2], [0]]);
  });

  it('cancels on release, another physical button, or a newly focused item', () => {
    const onTap = vi.fn();
    let target = 'assign/items/hammer/7';
    const hold = assignmentHold({ assignmentOf: () => target, onTap });
    hold.start(trigger, 0);
    hold.step([], 499);
    hold.step([trigger], 501);
    hold.start(trigger, 1000);
    hold.step([face], 1500);
    hold.start(trigger, 2000);
    target = 'assign/items/bow/7';
    hold.step([trigger], 2500);
    expect(onTap).not.toHaveBeenCalled();
  });
});
