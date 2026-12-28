/* @layer renderer-components @kind component */
import { keySetPlan } from '@app/input/key-places';
import { UnitBox } from '../../../primitives/UnitBox';
import type { KeyGridProps } from '../KeyboardDrawing.type';
import { KeyCap } from './KeyCap';

const KeyGrid = ({ codes, pressed }: KeyGridProps) => {
  const { keys, columns, rows } = keySetPlan(codes);
  return (
    <UnitBox w={columns} h={rows} className="key-grid">
      {keys.map(({ code, cap, x, y, w, h }) => (
        <UnitBox key={code} as="span" at={{ x, y }} w={w} h={h} className="key-grid__key">
          <KeyCap cap={cap} held={pressed.includes(code)} />
        </UnitBox>
      ))}
    </UnitBox>
  );
};

export { KeyGrid };
