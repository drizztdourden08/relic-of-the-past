/* @layer shared-hud @kind logic */
import { ART_FOLDER } from './art.constants';

const isHudArt = (file: string): boolean => file.startsWith(ART_FOLDER);

export { isHudArt };
