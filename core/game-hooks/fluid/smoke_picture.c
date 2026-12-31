/* @layer core-game-hooks @kind native */
// A cloud is a handful of round puffs. Each is born at its own moment, swells, drifts outwards and is eaten away from
// one side, until a thin crescent of it is left. Big ones stand close together over the body and hide it, small loose
// ones leave from the rim. Every puff is a ball in three flat tones, lit from above left.
#include "smoke_picture.h"
#include "smoke.h"
#include <math.h>
#include <string.h>

enum {
  kMaxPuffs = 34,
  kLooseShare = 3,  // one loose puff to this many of the body
  // In pixels, so that a cloud around a big body stays inside its picture.
  kMostDrift = 14,
  kMostRadius = 12,
};

typedef struct Puff {
  float x, y, across, up;  // where it starts from the feet, and how far it drifts
  float radius, eaten_from, eaten_at;
  int born, life;
} Puff;

typedef struct Ball {
  float x, y, radius;
  float bite_x, bite_y, bite;  // the part that is gone already, a circle from one side
} Ball;

typedef struct KindLook {
  int steps, puffs;    // for a body of 16 x 16
  float spread, size;  // how far the puffs drift, how big they grow, in shares of the body
} KindLook;

static const KindLook kLooks[] = {
  [kSmoke_Gone] = {8, 14, 0.34f, 0.30f},
  [kSmoke_Back] = {9, 14, 0.34f, 0.30f},
  [kSmoke_Grow] = {5, 13, 0.24f, 0.31f},
};

static uint32 Hash(uint32 value) {
  value = (value ^ 61) ^ (value >> 16);
  value *= 9;
  value ^= value >> 4;
  value *= 0x27d4eb2d;
  return value ^ (value >> 15);
}

static float Chance(uint32 seed, int which) { return (Hash(seed * 7919u + (uint32)which * 104729u) & 0xffff) / 65536.0f; }

static float Between(float from, float to, float share) { return from + (to - from) * share; }

int SmokePicture_Steps(int kind) { return kLooks[kind].steps; }

// A very small thing still gets a cloud one can see.
static float BodyOf(const SmokeShape *shape) { return fmaxf(shape->width * 0.65f + shape->height * 0.35f, 12.0f); }

static int BodyPuffs(const SmokeShape *shape) {
  const int most = kMaxPuffs * kLooseShare / (kLooseShare + 1), count = kLooks[shape->kind].puffs * (shape->width + shape->height) / 32;
  return count < 9 ? 9 : count > most ? most
                                      : count;
}

// The puffs of the body wind outwards over it, the first in the middle.
static Puff BodyPuff(const SmokeShape *shape, int number, int count) {
  const KindLook *look = &kLooks[shape->kind];
  const uint32 seed = shape->seed * 131u + (uint32)number * 17u;
  const float body = BodyOf(shape), out = sqrtf((number + 0.3f) / count), drift = fminf(body * look->spread, kMostDrift);
  const float angle = number * 2.4f + shape->seed * 0.77f + (Chance(seed, 1) - 0.5f) * 0.6f;
  const float x = cosf(angle) * out, y = sinf(angle) * out, reach = Between(0.6f, 1.3f, Chance(seed, 3));
  Puff puff;
  puff.x = x * shape->width * 0.46f;
  puff.y = -shape->height * 0.48f + y * shape->height * 0.43f;
  puff.across = x * drift * reach;
  puff.up = (0.35f - y * 0.55f) * drift * reach;
  puff.radius = fminf(body * look->size * Between(1.12f, 0.84f, out) * Between(0.92f, 1.12f, Chance(seed, 5)), kMostRadius);
  puff.eaten_from = 0.8f + (Chance(seed, 6) - 0.5f) * 2.4f;
  puff.eaten_at = 0.34f + Chance(seed, 7) * 0.24f;
  puff.born = 0;
  puff.life = look->steps - (int)(Chance(seed, 9) * 3.6f);
  return puff;
}

// A loose one starts at the rim and goes its own way, small and early.
static Puff LoosePuff(const SmokeShape *shape, int number, int count) {
  const KindLook *look = &kLooks[shape->kind];
  const uint32 seed = shape->seed * 173u + (uint32)number * 29u + 5u;
  const float body = BodyOf(shape), drift = fminf(body * look->spread, kMostDrift);
  const float angle = (number + Chance(seed, 1) * 0.8f) / count * 6.283f + shape->seed * 1.3f, x = cosf(angle), y = sinf(angle);
  Puff puff;
  puff.x = x * (shape->width * 0.5f + 2.0f);
  puff.y = fminf(-shape->height * 0.48f + y * (shape->height * 0.5f + 1.0f), -1.0f);
  puff.across = x * drift * Between(0.9f, 1.8f, Chance(seed, 3));
  puff.up = y > 0.2f ? 0.0f : drift * Between(0.5f, 1.5f, Chance(seed, 4));
  puff.radius = fmaxf(fminf(body * look->size * Between(0.34f, 0.58f, Chance(seed, 5)), 6.0f), 1.6f);
  puff.eaten_from = angle + 3.1f;
  puff.eaten_at = 0.4f;
  puff.born = 1 + (Chance(seed, 8) < 0.5f);
  puff.life = look->steps - puff.born - (int)(Chance(seed, 9) * 3.0f);
  return puff;
}

static bool BallOf(const Puff *puff, int step, Ball *ball) {
  const int age = step - puff->born;
  if (age < 0 || age >= puff->life) return false;
  const float share = (age + 0.5f) / puff->life, slowing = 1.0f - (1.0f - share) * (1.0f - share);
  const float swell = age == 0 ? 0.78f : share < 0.5f ? 1.0f
                                                      : Between(1.0f, 0.7f, (share - 0.5f) / 0.5f);
  const float eaten = share < puff->eaten_at ? 0.0f : (share - puff->eaten_at) / (1.0f - puff->eaten_at);
  ball->radius = puff->radius * swell;
  ball->x = kSmoke_FeetX + puff->x + puff->across * slowing;
  ball->y = kSmoke_FeetY + puff->y - puff->up * slowing;
  const float offset = ball->radius * (1.25f - eaten * 0.95f);
  ball->bite = ball->radius * eaten * 1.14f;
  ball->bite_x = ball->x + cosf(puff->eaten_from) * offset;
  ball->bite_y = ball->y + sinf(puff->eaten_from) * offset;
  return true;
}

// Round tones: how far a pixel is from the spot the light falls on, in shares of the ball.
static int ToneOf(float dx, float dy, bool is_low) {
  const float far = sqrtf((dx + 0.34f) * (dx + 0.34f) + (dy + 0.42f) * (dy + 0.42f)) + (is_low ? 0.14f : 0.0f);
  return far < 0.72f ? 4 : far < 1.2f ? 3
                                      : 2;
}

static void DrawBall(const Ball *ball, const SmokeShape *shape, uint8 *pixels) {
  if (ball->radius < 0.8f) return;
  const int reach = (int)ball->radius + 1;
  const bool is_low = ball->y - kSmoke_FeetY > -shape->height * 0.3f;
  for (int py = (int)ball->y - reach; py <= (int)ball->y + reach; py++) {
    for (int px = (int)ball->x - reach; px <= (int)ball->x + reach; px++) {
      if (px < 0 || py < 0 || px >= kSmoke_Side || py >= kSmoke_Side) continue;
      const float x = px + 0.5f - ball->x, y = py + 0.5f - ball->y, bx = px + 0.5f - ball->bite_x, by = py + 0.5f - ball->bite_y;
      if (x * x + y * y > ball->radius * ball->radius || bx * bx + by * by < ball->bite * ball->bite) continue;
      pixels[py * kSmoke_Side + px] = (uint8)ToneOf(x / ball->radius, y / ball->radius, is_low);
    }
  }
}

// A soft line where the cloud ends below and to the right; light smoke needs none above.
static void DrawOutline(uint8 *pixels) {
  static uint8 before[kSmoke_Side * kSmoke_Side];
  memcpy(before, pixels, sizeof(before));
  for (int i = kSmoke_Side; i < kSmoke_Side * (kSmoke_Side - 1) - 1; i++) {
    if (before[i] == 0) continue;
    const bool is_below = before[i + kSmoke_Side] == 0, is_right = before[i + 1] == 0;
    if ((is_below || is_right) && before[i] < 4) pixels[i] = 1;
  }
}

static void DrawPuff(const Puff *puff, const SmokeShape *shape, int step, uint8 *pixels) {
  Ball ball;
  if (BallOf(puff, step, &ball)) DrawBall(&ball, shape, pixels);
}

// The loose ones first, then the body from its rim to its middle: the big puffs lie over the others.
void SmokePicture_Draw(const SmokeShape *shape, int step, uint8 *pixels) {
  memset(pixels, 0, kSmoke_Side * kSmoke_Side);
  const int count = BodyPuffs(shape), loose = count / kLooseShare;
  for (int i = 0; i < loose; i++) {
    const Puff puff = LoosePuff(shape, i, loose);
    DrawPuff(&puff, shape, step, pixels);
  }
  for (int i = count - 1; i >= 0; i--) {
    const Puff puff = BodyPuff(shape, i, count);
    DrawPuff(&puff, shape, step, pixels);
  }
  DrawOutline(pixels);
}
