/* @layer shared-features @kind constants */
import type { FileSelectLook } from '../settings/hud-settings.type';

const DRAWN_FILE_SELECT_LOOKS: ReadonlySet<FileSelectLook> = new Set<FileSelectLook>(['enhanced', 'majora', 'modern', 'relic']);

export { DRAWN_FILE_SELECT_LOOKS };
