/* @layer renderer-lib @kind logic */
let held = false;
let settled = false;

const hear = (event: KeyboardEvent | MouseEvent): void => { held = event.shiftKey; };

const shiftAtStart = {
  listen: (): void => {
    window.addEventListener('keydown', hear);
    window.addEventListener('keyup', hear);
    window.addEventListener('mousemove', hear);
  },
  settle: (): boolean => {
    if (settled) return held;
    settled = true;
    window.removeEventListener('keydown', hear);
    window.removeEventListener('keyup', hear);
    window.removeEventListener('mousemove', hear);
    return held;
  },
};

export { shiftAtStart };
