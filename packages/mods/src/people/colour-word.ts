/* @layer packages @kind logic */
const colourWord = (red: number, green: number, blue: number): number => (red >> 3) | ((green >> 3) << 5) | ((blue >> 3) << 10);

export { colourWord };
