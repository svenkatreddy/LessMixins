# LessMixins

Commonly used Less mixins: gradients, shapes, transforms, retina images
and sprites, buttons and text helpers.

## Use

Copy `source/less/main.less` into your project, or import it from a
checkout of this repo:

```less
@import "main.less";

.btn {
  .gradient-horizontal(#1EBBA6, #3DBCC2);
  .size(130px, 20px);
  .border-radius(5px);
}
```

`source/less/main_test.less` exercises most mixins and
`source/index.html` is a small demo page for the compiled output.

## Build

Needs Node 20 or newer. The old Grunt 0.4 setup is gone; the build is a
small Node script using the current `less` package.

```
npm install
npm run build   # compiles dist/css and copies the demo into dist
npm test        # compiles in memory and checks the mixin output
npm run watch   # rebuild on changes under source
```

Open `dist/index.html` after a build to see the demo.

## Notes

This package is not published on npm. The name in package.json predates
npm naming rules and the plain `less-mixins` name is taken, so the
package is marked private for now. Publishing it later would mean
picking a scoped name first.

License: GPL-2.0-only, see the LICENSE file.
