/* @layer renderer-hud @kind logic */
import type { TouchButton } from '@rotp/features';
import { positionOfBinding, touchEmitBinding } from '@rotp/input-mapping';

const touchPositionOf = ({ emit }: TouchButton): string | null => positionOfBinding(touchEmitBinding(emit));

export { touchPositionOf };
