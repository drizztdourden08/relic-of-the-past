/* @layer shared-store @kind constants */
import { HUD_PACK_FILES } from '../../hud-pack/hud-pack.constants';
import { MSUL_MANIFEST_NAME } from '../../manifest';
import { MANIFEST_ENTRY } from '../../link-sprites/rsp.type';
import { NAMES_FILES, SET_FILES } from '../../sets/paths/paths.constants';
import { SPRITE_PACK_FILES } from '../../sprite-pack/sprite-pack.constants';
import type { Container, StoreKind } from '../types';

const CONTAINERS: readonly Container[] = ['msul', 'rsp', 'rlang', 'rnames', 'rhud', 'rspr'];

const CONTAINER_KIND: Record<Container, StoreKind> = {
  msul: 'music',
  rsp: 'character',
  rlang: 'language',
  rnames: 'names',
  rhud: 'hud',
  rspr: 'sprites',
};

const KIND_CONTAINER: Record<StoreKind, Container> = {
  music: 'msul',
  character: 'rsp',
  language: 'rlang',
  names: 'rnames',
  hud: 'rhud',
  sprites: 'rspr',
};

const CONTAINER_MANIFEST: Record<Container, string> = {
  msul: MSUL_MANIFEST_NAME,
  rsp: MANIFEST_ENTRY,
  rlang: SET_FILES.meta,
  rnames: NAMES_FILES.names,
  rhud: HUD_PACK_FILES.manifest,
  rspr: SPRITE_PACK_FILES.manifest,
};

export { CONTAINERS, CONTAINER_KIND, KIND_CONTAINER, CONTAINER_MANIFEST };
