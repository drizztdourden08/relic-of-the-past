/* @layer bridge-wasm @kind data */
const SHADER_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
const int NONE = 0;
const int GRASS = 1;
const int DIRT = 2;
const int TALL = 3;
const int THING = 4;
const int EDGE = 5;
const int SHADE = 6;
const int DETAIL = 7;
const int RIM = 8;
const int BUSH = 9;
const int LEDGE = 10;
const int BROW = 11;
const int PAVED = 12;
const int STUB = 13;
in vec2 v_at;
out vec4 o_color;
uniform vec2 u_size;
uniform vec2 u_home;

ivec2 inside(ivec2 at) { return clamp(at, ivec2(0), ivec2(u_size) - 1); }
bool isSoil(int kind) { return kind == DIRT || kind == LEDGE; }
bool stands(int kind) { return kind == THING || kind == BUSH; }
bool isGreen(int kind) { return kind == GRASS || kind == RIM || kind == STUB; }
bool isBare(int kind) { return kind == NONE || stands(kind) || kind == DETAIL || kind == PAVED; }
`;

export { SHADER_HEAD };
