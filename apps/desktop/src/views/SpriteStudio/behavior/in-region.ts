/* @layer renderer-components @kind logic */
import type { StudioEntry } from '../SpriteStudio.type';
import { ANY_REGION } from '../SpriteStudio.constants';
import { regionOfScreen } from './region-of-screen';

const inRegion = ({ screens }: StudioEntry, region: string): boolean =>
  region === ANY_REGION || screens.some((screen) => regionOfScreen(screen) === region);

export { inRegion };
