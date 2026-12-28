/* @layer renderer-components @kind constants */
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import type { StyleArtKinds } from './StyleGroup.type';

const STYLE_ART: StyleArtKinds = {
  picture: {
    table: 'stretched', title: 'hud-editor:style-art.picture',
    first: { picture: { file: 'art/plain/frame' } }, none: { picture: undefined },
    patched: ({ picture }, patch) => (picture ? { picture: withoutUnset({ ...picture, ...patch }) } : {}),
  },
  texture: {
    table: 'texture', title: 'hud-editor:style-art.texture',
    first: { texture: { file: 'art/plain/weave', opacity: 0.2 } }, none: { texture: undefined },
    patched: ({ texture }, patch) => (texture ? { texture: withoutUnset({ ...texture, ...patch }) } : {}),
  },
};

export { STYLE_ART };
