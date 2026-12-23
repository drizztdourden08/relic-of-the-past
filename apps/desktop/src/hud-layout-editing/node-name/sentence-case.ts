/* @layer renderer-components @kind logic */
const sentenceCase = (words: string): string => words.charAt(0).toLocaleUpperCase() + words.slice(1);

export { sentenceCase };
