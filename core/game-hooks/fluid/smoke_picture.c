/* @layer core-game-hooks @kind native */
// A cloud is a calm middle with a ring of round puffs around it, so that its outline is made of circles. A few small
// loose puffs stand off from it. Everything swells and drifts outwards; only after its full moment is each puff eaten
// away from one side, until a thin crescent of it is left. Every puff is a ball in three flat tones, lit from above left.
#include "smoke_picture.h"
#include "smoke.h"
#include <math.h>
#include <string.h>

enum {
  kMiddle = 3,
  kLoose = 3,
  kFewestRing = 7,
  kMostRing = 12,
  // In pixels, so that a cloud around a big body stays inside its picture.
  kMostDrift = 9,
  kMostRadius = 12,
  kFarthest = 46,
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
  int steps;
  float spread, size;  // how far the puffs drift, how big those of the ring grow, in shares of the body
} KindLook;

static const KindLook kLooks[] = {
  [kSmoke_Gone] = {8, 0.28f, 0.29f},
  [kSmoke_Back] = {9, 0.28f, 0.29f},
  [kSmoke_Grow] = {5, 0.20f, 0.315f},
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

static int RingPuffs(const SmokeShape *shape) {
  const int count = 5 + (shape->width + shape->height) / 11;
  return count < kFewestRing ? kFewestRing : count > kMostRing ? kMostRing
                                                               : count;
}

static float DriftOf(const SmokeShape *shape) { return fminf(BodyOf(shape) * kLooks[shape->kind].spread, kMostDrift); }

// The middle fills what the ring leaves open: one big puff, one to each side along the longer way.
static Puff MiddlePuff(const SmokeShape *shape, int number) {
  const uint32 seed = shape->seed * 131u + (uint32)number * 17u;
  const float side = (Chance(seed, 1) - 0.5f) * shape->width * 0.2f, half = (fminf(shape->width, shape->height) * 0.7f + fmaxf(shape->width, shape->height) * 0.3f) * 0.5f;
  static const float kAway[kMiddle] = {0.0f, 0.18f, -0.18f};
  const float longer = fmaxf(shape->width, shape->height) * kAway[number];
  const bool wide = shape->width > shape->height;
  Puff puff = {.x = side + (wide ? longer : 0), .y = -shape->height * 0.5f - (wide ? 0 : longer), .across = side * 0.4f, .up = DriftOf(shape) * 0.25f};
  puff.radius = half * Between(0.84f, 0.98f, Chance(seed, 5)) * (number == 0 ? 1.0f : 0.86f);
  puff.eaten_from = Chance(seed, 6) * 6.283f;
  puff.eaten_at = 0.5f + Chance(seed, 7) * 0.12f;
  puff.life = kLooks[shape->kind].steps - 1 - (int)(Chance(seed, 9) * 2.0f);
  return puff;
}

// The ring: round puffs side by side, big and small ones in turn, so that each shows as a circle of its own.
static Puff RingPuff(const SmokeShape *shape, int number, int count) {
  const KindLook *look = &kLooks[shape->kind];
  const uint32 seed = shape->seed * 151u + (uint32)number * 23u + 3u;
  const float angle = (number + (Chance(seed, 1) - 0.5f) * 0.6f) / count * 6.283f + shape->seed * 0.77f, x = cosf(angle), y = sinf(angle);
  const float reach = Between(0.3f, 1.8f, Chance(seed, 3)), away = Between(0.84f, 1.04f, Chance(seed, 2));
  const float size = number % 2 ? Between(0.7f, 0.95f, Chance(seed, 5)) : Between(1.0f, 1.32f, Chance(seed, 5));
  Puff puff = {.x = x * away * shape->width * 0.44f, .y = -shape->height * 0.49f + y * away * shape->height * 0.4f};
  puff.across = x * DriftOf(shape) * reach;
  puff.up = (y > 0.5f ? -0.1f : 0.3f - y * 0.55f) * DriftOf(shape) * reach;
  puff.radius = fminf(BodyOf(shape) * look->size * size, kMostRadius);
  puff.eaten_from = angle + 3.14f + (Chance(seed, 6) - 0.5f) * 1.6f;
  puff.eaten_at = 0.44f + Chance(seed, 7) * 0.24f;
  puff.life = look->steps - (int)(Chance(seed, 9) * 3.9f);
  return puff;
}

// A loose one stands off from the ring from the start and goes its own way.
static Puff LoosePuff(const SmokeShape *shape, int number) {
  const KindLook *look = &kLooks[shape->kind];
  const uint32 seed = shape->seed * 173u + (uint32)number * 29u + 5u;
  const float ring = fminf(BodyOf(shape) * look->size, kMostRadius), angle = (number + Chance(seed, 1) * 0.7f) / kLoose * 6.283f + shape->seed * 1.3f;
  const float radius = fmaxf(ring * Between(0.4f, 0.62f, Chance(seed, 5)), 1.9f), x = cosf(angle), y = -fabsf(sinf(angle)) * 0.9f + 0.25f;
  Puff puff = {.x = x * (shape->width * 0.45f + ring + radius * 1.15f), .y = -shape->height * 0.49f + y * (shape->height * 0.4f + ring + radius * 1.15f)};
  puff.x = fminf(fmaxf(puff.x, -kFarthest), kFarthest);
  puff.across = x * DriftOf(shape) * Between(0.8f, 1.6f, Chance(seed, 3));
  puff.up = DriftOf(shape) * Between(0.3f, 1.2f, Chance(seed, 4));
  puff.radius = radius;
  puff.eaten_from = angle + 3.1f;
  puff.eaten_at = 0.55f;
  puff.born = number == 0 ? 0 : 1;
  puff.life = look->steps - puff.born - (int)(Chance(seed, 9) * 2.5f);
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

// The loose ones and the upper half of the ring first, then the middle, then the lower half: it is the nearest.
void SmokePicture_Draw(const SmokeShape *shape, int step, uint8 *pixels) {
  memset(pixels, 0, kSmoke_Side * kSmoke_Side);
  const int count = RingPuffs(shape);
  for (int i = 0; i < kLoose; i++) {
    const Puff puff = LoosePuff(shape, i);
    DrawPuff(&puff, shape, step, pixels);
  }
  for (int part = 0; part < 3; part++) {
    for (int i = 0; i < (part == 1 ? kMiddle : count); i++) {
      const Puff puff = part == 1 ? MiddlePuff(shape, kMiddle - 1 - i) : RingPuff(shape, i, count);
      if (part == 1 || (puff.y > -shape->height * 0.49f) == (part == 2)) DrawPuff(&puff, shape, step, pixels);
    }
  }
  DrawOutline(pixels);
}
