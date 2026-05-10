precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_scroll;
uniform float u_mode;
uniform float u_variant;
uniform float u_burst;
varying vec2 v_uv;

#define PI 3.14159265359

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 m = mat2(1.62, 1.18, -1.18, 1.62);
  for (int i = 0; i < 6; i++) {
    v += amp * noise(p);
    p = m * p + 0.17;
    amp *= 0.5;
  }
  return v;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

vec3 palette(float t) {
  vec3 deep = vec3(0.10, 0.025, 0.055);
  vec3 rose = vec3(1.00, 0.25, 0.55);
  vec3 gold = vec3(1.00, 0.72, 0.34);
  vec3 violet = vec3(0.92, 0.34, 0.66);
  vec3 aqua = vec3(1.00, 0.82, 0.88);
  vec3 a = mix(deep, rose, smoothstep(0.02, 0.55, t));
  vec3 b = mix(gold, violet, smoothstep(0.42, 0.90, t));
  return mix(a, mix(b, aqua, smoothstep(0.76, 1.0, t)), smoothstep(0.38, 0.95, t));
}

float starField(vec2 uv, float time) {
  vec2 grid = floor(uv * u_resolution.xy / 4.0);
  float h = hash21(grid);
  float star = smoothstep(0.993, 1.0, h);
  float pulse = 0.45 + 0.55 * sin(time * 2.0 + h * 33.0);
  return star * pulse;
}

vec3 nebula(vec2 p, vec2 uv, float time) {
  vec2 q = p;
  q *= rot(0.18 * sin(time * 0.7));
  float cloudA = fbm(q * 1.8 + vec2(time * 0.32, -time * 0.12));
  float cloudB = fbm(q * 3.8 - vec2(time * 0.08, time * 0.23));
  float cloudC = fbm(q * 7.0 + cloudA * 2.1);
  float gas = smoothstep(0.16, 0.92, cloudA * 0.68 + cloudB * 0.38 + cloudC * 0.18);
  vec3 color = palette(gas);
  color += vec3(1.0, 0.75, 0.48) * pow(max(0.0, gas), 4.5) * 0.22;
  color += vec3(1.0, 0.52, 0.68) * pow(max(0.0, cloudB), 5.0) * 0.18;
  color += starField(uv + vec2(time * 0.01, 0.0), time) * vec3(1.0, 0.86, 0.92) * 1.2;
  return color;
}

float heartField(vec2 p) {
  p.y += 0.17;
  p.x *= 1.10;
  return pow(p.x * p.x + p.y * p.y - 0.30, 3.0) - p.x * p.x * p.y * p.y * p.y;
}

float heartMask(vec2 p, float blur) {
  return 1.0 - smoothstep(-blur, blur, heartField(p));
}

float heartRing(vec2 p, float width) {
  float h = abs(heartField(p));
  return exp(-pow(h / width, 2.0));
}

float heartAura(vec2 p) {
  return heartMask(p * 0.96, 0.032);
}

float petalDust(vec2 p, float time) {
  float dust = 0.0;
  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float lane = hash21(vec2(fi, 8.1));
    vec2 center = vec2(
      -1.15 + 2.30 * fract(lane + time * (0.035 + 0.012 * hash21(vec2(fi, 2.0)))),
      -0.82 + 1.64 * fract(hash21(vec2(fi, 4.7)) + time * (0.055 + 0.018 * hash21(vec2(fi, 3.0))))
    );
    center.x += 0.12 * sin(time * 1.3 + fi);
    vec2 q = p - center;
    q *= rot(1.4 * sin(time + fi));
    float petal = exp(-dot(q * vec2(12.0, 28.0), q * vec2(12.0, 28.0)));
    dust += petal * (0.55 + 0.45 * sin(time * 3.0 + fi));
  }
  return dust;
}

float loveRipple(vec2 p, float time) {
  float h0 = abs(heartField(p * (0.82 + 0.03 * sin(time * 1.4))));
  float h1 = abs(heartField(p * (0.70 + 0.02 * sin(time * 1.9 + 1.0))));
  float w0 = exp(-pow(h0 / 0.045, 2.0));
  float w1 = exp(-pow(h1 / 0.028, 2.0));
  return w0 * (0.55 + 0.45 * sin(time * 4.2)) + w1 * (0.45 + 0.55 * sin(time * 5.4 + 1.2));
}

vec3 heartPortal(vec2 p, vec2 uv, float time, float power) {
  float pulse = 1.0 + 0.035 * sin(time * 2.2) + 0.02 * sin(time * 4.8 + 0.8);
  vec2 q = p / pulse;
  q *= rot(0.10 * sin(time * 0.7) + 0.08 * fbm(p * 2.0));

  float innerHeart = heartMask(q * 1.95, 0.035);
  float softHeart = heartMask(q * 1.32, 0.060);
  float rim = heartRing(q * 1.12, 0.012);
  float halo = heartRing(q * 0.92, 0.030);
  float echo = heartRing(q * (0.76 + 0.03 * sin(time * 1.3)), 0.055);

  float smokeA = fbm(q * 3.0 + vec2(time * 0.26, -time * 0.14));
  float smokeB = fbm(q * 5.5 - vec2(time * 0.09, time * 0.11) + smokeA * 0.6);
  float liquid = smoothstep(0.18, 0.96, smokeA * 0.70 + smokeB * 0.30);

  vec2 rippleP = q + vec2(0.06 * sin(time + q.y * 6.0), 0.04 * cos(time * 1.2 + q.x * 6.0));
  float ribbon = heartRing(rippleP * (1.00 + 0.02 * sin(time * 3.0)), 0.018);
  float dust = petalDust(p * 0.85, time);

  vec3 dustColor = nebula(p * 0.82 + vec2(sin(time) * 0.09, cos(time * 0.9) * 0.08), uv, time) * 0.40;
  vec3 color = dustColor;

  vec3 rimColor = mix(vec3(1.0, 0.92, 0.96), vec3(1.0, 0.34, 0.62), 0.62 + 0.38 * sin(time * 2.0 + smokeA * 5.0));
  color += rim * rimColor * (1.6 * power);
  color += halo * vec3(1.0, 0.74, 0.46) * (0.68 + 0.32 * sin(time * 2.8 + smokeB * 4.0));
  color += echo * vec3(1.0, 0.44, 0.72) * 0.26;
  color += ribbon * vec3(1.0, 0.82, 0.56) * 0.60;
  color += softHeart * vec3(1.0, 0.45, 0.66) * (0.15 + 0.48 * liquid);
  color += innerHeart * vec3(1.0, 0.94, 0.97) * 0.28;
  color *= (1.0 - innerHeart * 0.55);
  color += dust * vec3(1.0, 0.78, 0.52) * 0.22;
  color += starField(uv + p * 0.014, time) * vec3(1.0, 0.90, 0.96) * 1.4;
  return color;
}

vec3 shaderVariantColor(vec2 p, vec2 uv, float time, vec3 base) {
  float heart = heartAura(p * 0.86);
  float dust = petalDust(p, time);
  float ripple = loveRipple(p, time);
  float burst = u_burst * exp(-length(p) * 1.2);

  vec3 color = base;

  if (u_variant < 0.5) {
    color += heart * vec3(1.0, 0.18, 0.46) * (0.42 + 0.62 * u_burst);
    color += ripple * vec3(1.0, 0.68, 0.38) * (0.10 + 0.36 * u_burst);
  } else if (u_variant < 1.5) {
    float aura = smoothstep(1.20, 0.06, length(p));
    float haze = fbm(p * 2.1 + vec2(time * 0.14, -time * 0.10));
    color = mix(color, vec3(1.0, 0.34, 0.62), 0.24 + 0.16 * haze);
    color += aura * vec3(1.0, 0.58, 0.72) * (0.28 + 0.45 * u_burst);
    color += heartRing(p * 0.70, 0.036) * vec3(1.0, 0.84, 0.90) * 0.18;
  } else if (u_variant < 2.5) {
    color += dust * vec3(1.0, 0.74, 0.47) * (0.60 + 0.65 * u_burst);
    color += dust * vec3(1.0, 0.26, 0.55) * 0.28;
    color += heart * vec3(1.0, 0.34, 0.54) * 0.16;
  } else {
    float memory = sin((p.x + p.y) * 6.0 + time * 2.2) * 0.5 + 0.5;
    float glow = smoothstep(1.15, 0.16, length(p));
    color = mix(color, vec3(1.0, 0.58, 0.28), 0.22 * memory);
    color += glow * vec3(1.0, 0.74, 0.42) * (0.20 + 0.45 * u_burst);
    color += starField(uv + vec2(time * 0.02, -time * 0.01), time) * vec3(1.0, 0.82, 0.52) * 2.2;
    color += heartRing(p * 0.78, 0.050) * vec3(1.0, 0.85, 0.58) * 0.16;
  }

  color += burst * vec3(1.0, 0.55, 0.75) * 0.32;
  return color;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  vec2 mouse = u_mouse / max(u_resolution, vec2(1.0));
  vec2 m = mouse * 2.0 - 1.0;
  m.x *= u_resolution.x / u_resolution.y;

  float time = u_time * 0.55;
  p += m * 0.035;
  p *= rot(0.015 * sin(u_scroll * 0.002));

  vec3 color;

  if (u_mode < 0.5) {
    color = nebula(p * 1.06 + vec2(u_scroll * 0.00006, 0.0), uv, time * 0.36);
    color *= 0.62;
    color += vec3(0.26, 0.05, 0.14) * 0.18;
  } else if (u_mode < 1.5) {
    color = heartPortal(p * 1.02, uv, time * 0.44, 0.80);
    color = mix(color, vec3(1.0, 0.42, 0.70), 0.08);
    color += heartAura(p * 0.92) * vec3(1.0, 0.25, 0.50) * 0.12;
  } else {
    color = heartPortal(p * 0.88, uv, time * 0.68, 1.12);
    float aura = smoothstep(1.15, 0.12, length(p));
    color += aura * vec3(0.28, 0.06, 0.16);
    color += heartAura(p * 0.82) * vec3(1.0, 0.30, 0.55) * 0.22;
    color += heartAura(p * 1.05) * vec3(1.0, 0.76, 0.44) * 0.08;
    color = shaderVariantColor(p, uv, time, color);
  }

  float vignette = smoothstep(1.34, 0.20, length(p));
  color *= vignette;
  color = pow(color, vec3(0.88));

  gl_FragColor = vec4(color, 1.0);
}
