/* @layer packages @kind logic */
const jsonOf = (text: string): { value: unknown } | { detail: string } => {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    return { detail: error instanceof Error ? error.message : String(error) };
  }
};

export { jsonOf };
