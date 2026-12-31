/* @layer packages @kind logic */
const sayWrong = (text: string): void => { process.stderr.write(`${text}\n`); };

export { sayWrong };
