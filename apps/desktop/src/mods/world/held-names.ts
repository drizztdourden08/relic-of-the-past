/* @layer renderer-app @kind store */
import type { EmscriptenModule } from '@rotp/game-core';

const heldNames: { module: EmscriptenModule | null; key: string } = { module: null, key: '' };

export { heldNames };
