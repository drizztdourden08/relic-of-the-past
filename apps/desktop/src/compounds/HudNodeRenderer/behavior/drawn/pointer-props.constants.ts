/* @layer renderer-hud @kind constants */
import type { CSSProperties } from 'react';

const TOUCHED: CSSProperties = { pointerEvents: 'auto', cursor: 'pointer' };
const PASSED_THROUGH: CSSProperties = { pointerEvents: 'none' };

export { PASSED_THROUGH, TOUCHED };
