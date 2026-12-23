/* @layer renderer-app @kind logic */
import { HUD_SPANS } from './dev-tools.constants';
import type { MemoryPlace } from './dev-tools.type';

const showsOnHud = ({ space, address }: MemoryPlace, length: number): boolean =>
  HUD_SPANS.some((span) => span.space === space && address <= span.last && address + length > span.first);

export { showsOnHud };
