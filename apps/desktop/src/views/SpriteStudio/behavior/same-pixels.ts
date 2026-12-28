/* @layer renderer-components @kind logic */
const samePixels = (left: ArrayLike<number | string> | undefined, right: ArrayLike<number | string> | undefined): boolean => {
  if (!left || !right || left.length !== right.length) return left === right;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return false;
  }
  return true;
};

export { samePixels };
