/* @layer shared-game @kind logic */
import type { NamePack } from '../../names-pack/names-pack.type';

const clonePack = (pack: NamePack): NamePack => JSON.parse(JSON.stringify(pack)) as NamePack;

export { clonePack };
