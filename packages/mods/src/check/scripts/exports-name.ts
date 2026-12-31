/* @layer packages @kind logic */
const exportsName = (code: string, name: string): boolean =>
  new RegExp(`\\bexport\\s+(?:async\\s+)?(?:const|let|var|function\\s*\\*?)\\s*${name}\\b`).test(code)
  || new RegExp(`\\bexport\\s*\\{[^}]*\\b${name}\\b\\s*[,}]`).test(code);

export { exportsName };
