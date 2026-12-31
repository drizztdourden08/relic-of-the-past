/* @layer packages @kind constants */
const LEFT_OUT_FOLDERS: ReadonlySet<string> = new Set(['node_modules', 'types']);
const LEFT_OUT_FILES: ReadonlySet<string> = new Set(['GUIDE.md', 'jsconfig.json', 'Thumbs.db', 'desktop.ini']);

export { LEFT_OUT_FILES, LEFT_OUT_FOLDERS };
