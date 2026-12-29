/* @layer bridge-wasm @kind data */
const LAMPS_FRAG = `#version 300 es
precision highp float;
#define MAX_LAMPS 24
in vec2 v_at;
out vec4 o_lamps;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform vec2 u_size;
uniform int u_count;
uniform vec4 u_lamps[MAX_LAMPS];
uniform vec4 u_colors[MAX_LAMPS];

float open(vec3 from, vec3 to) {
  float lowest = 1.0;
  for (int i = 1; i < 18; i += 1) {
    float share = float(i) / 18.0;
    vec3 at = mix(from, to, share);
    float above = at.z + 1.0 - texture(u_plan, at.xy / u_size).r;
    lowest = min(lowest, smoothstep(-4.0, 1.5, above));
  }
  return lowest;
}

void main() {
  vec4 surface = texelFetch(u_surface, ivec2(v_at), 0);
  vec3 normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  vec3 from = vec3(v_at.x, v_at.y + surface.x, surface.y);
  from.xy += normal.xy * 1.6;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < u_count; i += 1) {
    vec3 lamp = u_lamps[i].xyz;
    vec3 toLamp = lamp - from;
    float away = length(toLamp);
    float reach = u_lamps[i].w;
    if (away >= reach) continue;
    float fall = 1.0 - away / reach;
    float facing = clamp((dot(normal, toLamp / max(away, 0.01)) + 0.35) / 1.35, 0.0, 1.0);
    sum += u_colors[i].rgb * u_colors[i].a * fall * fall * facing * open(from, lamp);
  }
  o_lamps = vec4(sum * 0.5, 1.0);
}
`;

export { LAMPS_FRAG };
