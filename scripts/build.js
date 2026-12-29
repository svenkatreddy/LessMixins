// Minimal build that replaces the old Grunt setup.
// Compiles the Less sources into dist/css and copies the demo page,
// the Less sources and the images into dist, like the Grunt copy task did.
const fs = require('fs');
const path = require('path');
const less = require('less');

const root = path.join(__dirname, '..');
const sourceDir = path.join(root, 'source');
const distDir = path.join(root, 'dist');

async function compileLess(fileName) {
  const input = path.join(sourceDir, 'less', fileName);
  const output = path.join(distDir, 'css', fileName.replace(/\.less$/, '.css'));
  const source = fs.readFileSync(input, 'utf8');
  const result = await less.render(source, { filename: input });
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, result.css);
  console.log('compiled ' + path.relative(root, output));
}

function copyTree(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyTree(src, dest);
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

async function build() {
  await compileLess('main.less');
  await compileLess('main_test.less');
  fs.copyFileSync(path.join(sourceDir, 'index.html'), path.join(distDir, 'index.html'));
  copyTree(path.join(sourceDir, 'less'), path.join(distDir, 'less'));
  copyTree(path.join(sourceDir, 'images'), path.join(distDir, 'images'));
  console.log('build done');
}

build().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});

if (process.argv.includes('--watch')) {
  let timer = null;
  fs.watch(sourceDir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      build().catch((error) => console.error(error.message || error));
    }, 100);
  });
  console.log('watching source for changes, Ctrl+C to stop');
}
