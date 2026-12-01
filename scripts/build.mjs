// Deploy-time build: copies every tracked file into _site/ and minifies CSS, JS and JSON.
// Sources stay hand-authored and unminified; only the Pages artifact is minified.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { transform } from 'esbuild';

const OUT = '_site';
rmSync(OUT, { recursive: true, force: true });
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
let before = 0, after = 0;

for (const f of files) {
  const dst = join(OUT, f);
  mkdirSync(dirname(dst), { recursive: true });
  const ext = extname(f);
  const minifiable = (ext === '.css' || ext === '.js') && /^(css|js)\//.test(f);
  if (minifiable) {
    const src = readFileSync(f, 'utf8');
    const { code } = await transform(src, { loader: ext.slice(1), minify: true, legalComments: 'none' });
    writeFileSync(dst, code);
    before += src.length; after += code.length;
  } else if (ext === '.json' && f.startsWith('js/i18n/')) {
    const src = readFileSync(f, 'utf8');
    const code = JSON.stringify(JSON.parse(src));
    writeFileSync(dst, code);
    before += src.length; after += code.length;
  } else {
    copyFileSync(f, dst);
  }
}
console.log(`build: ${files.length} files -> ${OUT}/, css/js/json ${before} -> ${after} bytes`);
