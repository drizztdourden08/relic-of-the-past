/* @layer shared-hud @kind data */
import versionsJson from '../../../data/versions.json';
import type { HudVersionSource } from './versions.type';

const VERSION_SOURCES = versionsJson as Readonly<Partial<Record<string, HudVersionSource>>>;

export { VERSION_SOURCES };
