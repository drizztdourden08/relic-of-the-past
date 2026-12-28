/* @layer renderer-components @kind constants */
import type { StyleArtKinds } from './StyleGroup.type';

const STYLE_ART: StyleArtKinds = {
  picture: { table: 'stretched', title: 'hud-editor:style-art.picture', first: { file: 'art/plain/frame' } },
  texture: { table: 'texture', title: 'hud-editor:style-art.texture', first: { file: 'art/plain/weave', opacity: 0.2 } },
};

export { STYLE_ART };
