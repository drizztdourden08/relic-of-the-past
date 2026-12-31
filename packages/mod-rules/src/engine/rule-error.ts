/* @layer packages @kind logic */
class RuleError extends Error {
  override readonly name = 'RuleError';
  readonly line: number | null;

  constructor(text: string, line: number | null = null) {
    super(text);
    this.line = line;
  }
}

export { RuleError };
