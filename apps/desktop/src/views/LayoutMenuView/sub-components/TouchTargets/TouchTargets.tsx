/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../primitives/HudBox';
import { UnitBox } from '../../../../primitives/UnitBox';
import type { TouchTargetsProps } from './TouchTargets.type';
import './TouchTargets.css';

const TouchTargets = ({ spots, scale, children }: TouchTargetsProps) => (
  <HudBox className="touch-targets">
    {spots.map(({ slot, label, x, y, size }) => (
      <UnitBox
        key={slot}
        className="touch-targets__button"
        w={size * scale}
        h={size * scale}
        at={{ x: (x - size / 2) * scale, y: (y - size / 2) * scale }}
      >
        {label}
      </UnitBox>
    ))}
    {children}
  </HudBox>
);

export { TouchTargets };
