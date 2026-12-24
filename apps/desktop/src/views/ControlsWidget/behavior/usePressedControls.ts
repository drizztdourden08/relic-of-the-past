/* @layer renderer-widgets @kind hook */
import { useEffect, useState } from 'react';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { NOTHING_PRESSED } from '../ControlsWidget.constants';
import type { ControlSectionData, LivePress } from '../ControlsWidget.type';
import { nextPress } from './next-press';
import { pressedIds } from './pressed-ids';
import { sameIds } from './same-ids';

const usePressedControls = (sections: readonly ControlSectionData[]): LivePress => {
  const [press, setPress] = useState(NOTHING_PRESSED);

  useEffect(() => {
    const manager = getInputManager();
    const controls = sections.flatMap((section) => section.controls);
    let last: ReadonlySet<string> | null = null;
    return manager.onInputState(() => {
      const ids = pressedIds(controls, manager);
      if (last && sameIds(last, ids)) return;
      last = ids;
      setPress((shown) => nextPress(shown, ids, controls));
    });
  }, [sections]);

  return press;
};

export { usePressedControls };
