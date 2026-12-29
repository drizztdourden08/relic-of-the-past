/* @layer bridge-wasm @kind logic */
const readEntry = (bytes: Uint8Array): unknown => {
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
};

export { readEntry };
