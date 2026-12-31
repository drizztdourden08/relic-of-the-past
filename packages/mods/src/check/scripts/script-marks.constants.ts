/* @layer packages @kind constants */
const IMPORT_RE = /^[ \t]*(?:import|export)\b[^;'"`()]*(['"])([^'"\n]+)\1|\bimport\s*\(\s*(['"`])([^'"`\n]+)\3/gm;
const NET_RE = /\bnet\s*\.\s*fetch\s*\(\s*(['"`])(https?:\/\/[^'"`/?#$\s]+)/g;
const APP_IN_PAGE_RE = /(?<![\w.$])app\s*\.\s*(?:settings|store|pages|rules|net|hud|actions|notify|text|log)\b/g;
const PAGE_IN_APP_RE = /(?<![\w.$])(?:document|window)\s*\./g;
const WEB_RE = /(?<![\w.$])(?:fetch|XMLHttpRequest|WebSocket|EventSource|importScripts|localStorage|sessionStorage|indexedDB)\s*[(.]/g;
const KEPT_NAME_RE = /[^\w$]/g;

export { APP_IN_PAGE_RE, IMPORT_RE, KEPT_NAME_RE, NET_RE, PAGE_IN_APP_RE, WEB_RE };
