/* @layer renderer-components @kind logic */
const samePixels = (left: ArrayLike<number | string> | undefined, right: ArrayLike<number | string> | undefined): boolean => {
  if (!left || !right) return left === right;
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return false;
  }
  return true;
};

export { samePixels };
