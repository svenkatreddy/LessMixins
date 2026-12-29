// Compiles the demo stylesheet in memory and checks that the mixins
// still produce the expected CSS. No snapshot file to keep in sync,
// just the declarations that matter.
const fs = require('fs');
const path = require('path');
const less = require('less');

const root = path.join(__dirname, '..');

async function compile(fileName) {
  const input = path.join(root, 'source', 'less', fileName);
  const source = fs.readFileSync(input, 'utf8');
  const result = await less.render(source, { filename: input });
  return result.css;
}

async function main() {
  const mainCss = await compile('main.less');
  const testCss = (await compile('main_test.less')).toLowerCase();
  const checks = [
    ['main.less compiles to charset only', mainCss.trim() === '@charset "utf-8";'],
    ['btn1 gradient', testCss.includes('linear-gradient(to right, #1ebba6, #3dbcc2)')],
    ['btn1 size', testCss.includes('width: 130px')],
    ['triangle shape', testCss.includes('border-bottom: 12px solid red')],
    ['circle radius', testCss.includes('border-radius: 10px')],
    ['retina media query', testCss.includes('min-resolution: 2dppx')],
    ['sprite position', testCss.includes('background-position: 0px -2px')],
  ];
  let failed = 0;
  for (const [name, ok] of checks) {
    console.log((ok ? 'ok   ' : 'FAIL ') + name);
    if (!ok) failed += 1;
  }
  if (failed > 0) {
    console.error(failed + ' check(s) failed');
    process.exit(1);
  }
  console.log('all ' + checks.length + ' checks passed');
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
