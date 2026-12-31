/* @layer core-game-hooks @kind native */
// A cloud is a handful of puffs, and a puff is a ball with smaller ones turning around it. Each puff is born at its
// own moment, swells, drifts outwards and is eaten away from one side, until a thin crescent is left of every ball.
// The balls are lit from above left in a few flat colors.
#include "smoke_picture.h"
#include "smoke.h"
#include <math.h>
#include <string.h>

enum {
  kMaxPuffs = 24,
  kBalls = 5,  // the ball in the middle of a puff and those around it
  // In pixels, so that a cloud around a big body stays inside its picture.
  kMostDrift = 15,
  kMostRadius = 13,
};

typedef struct Puff {
  float x, y, across, up;  // where it starts from the feet, and how far it drifts
  float radius, turn, spin;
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
  [kSmoke_Gone] = {8, 11, 0.60f, 0.38f},
  [kSmoke_Back] = {9, 11, 0.62f, 0.38f},
  [kSmoke_Grow] = {5, 9, 0.36f, 0.37f},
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
static float BodyOf(const SmokeShape *shape) { return fmaxf((shape->width + shape->height) * 0.5f, 13.0f); }

static int PuffCount(const SmokeShape *shape) {
  const int count = kLooks[shape->kind].puffs * (shape->width + shape->height) / 32;
  return count < 8 ? 8 : count > kMaxPuffs ? kMaxPuffs
                                           : count;
}

// The puffs wind outwards over the body, big ones in the middle, so that together they hide it. Those at the feet run
// along the ground.
static Puff PuffOf(const SmokeShape *shape, int number, int count) {
  const KindLook *look = &kLooks[shape->kind];
  const uint32 seed = shape->seed * 131u + (uint32)number * 17u;
  const float body = BodyOf(shape), out = sqrtf((number + 0.4f) / count), drift = fminf(body * look->spread, kMostDrift);
  const float angle = number * 2.4f + shape->seed * 0.77f + (Chance(seed, 1) - 0.5f) * 0.9f;
  const float x = cosf(angle) * out, y = sinf(angle) * out, reach = Between(0.55f, 1.35f, Chance(seed, 3));
  const bool is_low = y > 0.45f;
  Puff puff;
  puff.x = x * shape->width * 0.56f;
  puff.y = -shape->height * 0.46f + y * shape->height * 0.5f;
  puff.across = (x * 1.15f + (Chance(seed, 4) - 0.5f) * 0.4f) * drift * reach;
  puff.up = is_low ? -1.0f : (0.45f - y * 0.75f) * drift * reach;
  puff.radius = fminf(body * look->size * Between(1.22f, 0.86f, out) * Between(0.9f, 1.15f, Chance(seed, 5)), kMostRadius);
  puff.turn = Chance(seed, 6) * 6.283f;
  puff.spin = Between(0.15f, 0.55f, Chance(seed, 7)) * (x < 0.0f ? -1.0f : 1.0f);
  puff.born = out < 0.75f || Chance(seed, 8) < 0.4f ? 0 : 1;
  puff.life = look->steps - puff.born - (int)(Chance(seed, 9) * 3.8f);
  return puff;
}

static Ball BallOf(const Puff *puff, uint32 seed, int number, int age) {
  const float share = (age + 0.5f) / puff->life, slowing = 1.0f - (1.0f - share) * (1.0f - share);
  const float swell = age == 0 ? 0.72f : share < 0.45f ? 1.0f
                                                       : Between(1.0f, 0.62f, (share - 0.45f) / 0.55f);
  const float angle = puff->turn + puff->spin * age + number * 1.571f + Chance(seed, number + 20) * 0.7f;
  const float away = number == 0 ? 0.0f : puff->radius * Between(0.62f, 0.85f, share);
  Ball ball;
  ball.radius = puff->radius * swell * (number == 0 ? 1.0f : Between(0.5f, 0.72f, Chance(seed, number + 30)));
  ball.x = kSmoke_FeetX + puff->x + puff->across * slowing + cosf(angle) * away;
  ball.y = kSmoke_FeetY + puff->y - puff->up * slowing + sinf(angle) * away * 0.8f;
  const float start = 0.36f + Chance(seed, number + 40) * 0.2f, eaten = share < start ? 0.0f : (share - start) / (1.0f - start);
  const float from = 0.8f + (Chance(seed, number + 50) - 0.5f) * 2.2f, offset = ball.radius * (1.25f - eaten * 0.95f);
  ball.bite = ball.radius * eaten * 1.12f;
  ball.bite_x = ball.x + cosf(from) * offset;
  ball.bite_y = ball.y + sinf(from) * offset;
  return ball;
}

// |shade| darkens the balls that lie low and to the right in the cloud, so that it has one body.
static int ToneOf(float dx, float dy, float shade) {
  const float light = 0.5f - dx * 0.42f - dy * 0.6f - shade;
  return light > 0.92f ? 5 : light > 0.52f ? 4
                         : light > 0.1f    ? 3
                                           : 2;
}

static void DrawBall(const Ball *ball, const SmokeShape *shape, uint8 *pixels) {
  if (ball->radius < 0.8f) return;
  const float shade = (ball->x - kSmoke_FeetX) / shape->width * 0.16f + ((ball->y - kSmoke_FeetY) / shape->height + 0.5f) * 0.3f;
  const int reach = (int)ball->radius + 1;
  for (int py = (int)ball->y - reach; py <= (int)ball->y + reach; py++) {
    for (int px = (int)ball->x - reach; px <= (int)ball->x + reach; px++) {
      if (px < 0 || py < 0 || px >= kSmoke_Side || py >= kSmoke_Side) continue;
      const float x = px + 0.5f - ball->x, y = py + 0.5f - ball->y, bx = px + 0.5f - ball->bite_x, by = py + 0.5f - ball->bite_y;
      if (x * x + y * y > ball->radius * ball->radius || bx * bx + by * by < ball->bite * ball->bite) continue;
      pixels[py * kSmoke_Side + px] = (uint8)ToneOf(x / ball->radius, y / ball->radius, shade);
    }
  }
}

static void DrawPuff(const Puff *puff, const SmokeShape *shape, uint32 seed, int step, uint8 *pixels) {
  const int age = step - puff->born;
  if (age < 0 || age >= puff->life) return;
  for (int number = kBalls - 1; number >= 0; number--) {
    const Ball ball = BallOf(puff, seed, number, age);
    DrawBall(&ball, shape, pixels);
  }
}

// A dark line where the cloud ends below and to the right; light smoke needs none above.
static void DrawOutline(uint8 *pixels) {
  static uint8 before[kSmoke_Side * kSmoke_Side];
  memcpy(before, pixels, sizeof(before));
  for (int i = kSmoke_Side; i < kSmoke_Side * (kSmoke_Side - 1) - 1; i++) {
    if (before[i] == 0) continue;
    const bool is_below = before[i + kSmoke_Side] == 0, is_right = before[i + 1] == 0;
    if (is_below || is_right) pixels[i] = is_below && before[i] < 4 ? 1 : before[i] < 3 ? 1
                                                                                        : 2;
  }
}

// The outer puffs first and the big ones in the middle over them, then those at the feet: they are the nearest.
void SmokePicture_Draw(const SmokeShape *shape, int step, uint8 *pixels) {
  memset(pixels, 0, kSmoke_Side * kSmoke_Side);
  const int count = PuffCount(shape);
  for (int is_low = 0; is_low < 2; is_low++) {
    for (int i = count - 1; i >= 0; i--) {
      const Puff puff = PuffOf(shape, i, count);
      if ((puff.up < 0.0f) == (is_low != 0)) DrawPuff(&puff, shape, shape->seed * 31u + (uint32)i, step, pixels);
    }
  }
  DrawOutline(pixels);
}
