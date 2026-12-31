/* @layer bridge-wasm @kind data */
import { LAMP_LIGHT } from './lamp-light';

const TRAP_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform sampler2D u_palette;
uniform vec4 u_trap;
uniform vec2 u_view;
uniform float u_bright;

vec3 inkOf(int ink) { return texelFetch(u_palette, ivec2(ink, 0), 0).rgb; }

${LAMP_LIGHT}
bool isTrap(ivec2 frame) {
  uvec2 owner = texelFetch(u_mask, clamp(frame, ivec2(0), textureSize(u_mask, 0) - 1), 0).rg;
  return owner.r == 6u && int(owner.g) == int(u_trap.w);
}

bool isFloor(ivec2 frame) { return texelFetch(u_mask, frame, 0).r <= 2u; }
`;

export { TRAP_HEAD };
