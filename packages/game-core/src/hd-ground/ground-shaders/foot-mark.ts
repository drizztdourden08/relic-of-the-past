/* @layer bridge-wasm @kind data */
const FOOT_MARK = `
const int FOOT_ROWS = 14;

int lowestRow(ivec2 at) {
  for (int down = 0; down < FOOT_ROWS; down += 1) if (!stands(kindAt(at + ivec2(0, down + 1)))) return down;
  return -1;
}

int depthOf(ivec2 place) {
  int depth = 0;
  for (int down = 0; down <= 10; down += 1) {
    if (!stands(kindAt(place + ivec2(0, down)))) break;
    depth = down;
  }
  return depth;
}

bool isLevel(ivec2 place, int depth) { return depth <= 1 && (stands(kindAt(place)) || stands(kindAt(place - ivec2(0, 1)))); }

bool goesDeeper(ivec2 edge) {
  int level = 1;
  bool isSteep = false, isLeft = false, isRight = false, isRunLeft = true, isRunRight = true;
  for (int over = 1; over <= 8; over += 1) {
    int left = depthOf(edge - ivec2(over, 0)), right = depthOf(edge + ivec2(over, 0));
    isRunLeft = isRunLeft && isLevel(edge - ivec2(over, 0), left);
    isRunRight = isRunRight && isLevel(edge + ivec2(over, 0), right);
    level += (isRunLeft ? 1 : 0) + (isRunRight ? 1 : 0);
    isLeft = isLeft || left >= 3;
    isRight = isRight || right >= 3;
    isSteep = isSteep || float(max(left, right)) > float(over) * 0.9 + 1.6;
  }
  return (isLeft && isRight) || (isSteep && level < 6);
}

float footMark(ivec2 at) {
  int down = lowestRow(at);
  return down < 0 || goesDeeper(at + ivec2(0, down)) ? 0.0 : float(down + 1) / 255.0;
}
`;

export { FOOT_MARK };
