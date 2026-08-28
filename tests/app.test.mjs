import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const files = { html: await readFile('index.html','utf8'), ts: await readFile('src/main.ts','utf8'), css: await readFile('src/style.css','utf8') };
test('required structure and concepts are present', () => { assert.match(files.html, /<header|<main|<section/); assert.match(files.ts, /interface Product/); assert.match(files.ts, /fetch\(/); assert.match(files.ts, /async/); assert.match(files.ts, /localStorage/); assert.match(files.ts, /\.filter\(/); assert.match(files.ts, /\.map\(/); assert.match(files.ts, /closest/); assert.match(files.css, /minmax\(/); assert.match(files.css, /auto-fit/); assert.match(files.css, /transition/); });
