/* @layer renderer-widgets @kind component */
import { useMemo } from 'react';
import { PadOverlay } from '@drizztdourden08/brock-input/renderer';
import { PAD_SHAPES } from '@app/input/pad-art';
import { ValueBox } from '@app/primitives/ValueBox';
import { inkTransform } from '../behavior/ink-transform';
import { namedSize } from '../behavior/named-size';
import { useInkBounds } from '../behavior/useInkBounds';
import { usePadDirectionNames } from '../behavior/usePadDirectionNames';
import type { NamedPadProps } from '../ControlsWidget.type';

const NamedPad = ({ pad, parts, state, width, height }: NamedPadProps) => {
  const { drawnRef, ink } = useInkBounds();
  const directionNames = usePadDirectionNames();
  const { outline, anchors } = PAD_SHAPES[pad.look];
  const values = useMemo(() => {
    const size = namedSize({ width, height });
    return { width: size.width, minHeight: size.height, transform: ink ? inkTransform({ width, height }, ink) : undefined };
  }, [width, height, ink]);

  return (
    <ValueBox ref={drawnRef} className="controls-stage__named" values={values}>
      <PadOverlay outline={outline} anchors={anchors} slots={parts} state={state} label={pad.name} directionNames={directionNames} />
    </ValueBox>
  );
};

export { NamedPad };
