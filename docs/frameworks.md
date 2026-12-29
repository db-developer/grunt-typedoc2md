# Frameworks

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

This page lists the frameworks and tools that `grunt-typedoc2md` uses.
Grunt (`>=1.3.0`), typedoc (`>=0.27.0`) and typedoc-plugin-markdown
(`>=4.3.0`) are peer dependencies: the project that loads the plugin with
`grunt.loadNpmTasks()` provides them, and this repository also lists them
as devDependencies. All other tools are devDependencies. The package has
no `dependencies`.

## Runtime

### [typedoc](https://typedoc.org/)

Generates the documentation from the TypeScript sources. The task loads it
with `require` when it runs and calls its JavaScript API.

### [typedoc-plugin-markdown](https://www.npmjs.com/package/typedoc-plugin-markdown)

The typedoc plugin that writes the documentation as Markdown. The task adds
it to the list `plugin` of the typedoc options, unless its option
`typedoc-plugin-markdown` is `false`. Every version supports only certain
versions of typedoc.

## Build and test

### [Grunt](https://gruntjs.com/)

The task runner of this repository. It runs linting, tests, coverage,
build and packaging. This entry includes the Grunt plugins in the
`devDependencies` of `package.json`. The tasks and their order are
described in [Grunt tasks](grunt.md).

### [ESLint](https://eslint.org/)

Statically analyzes the sources and finds problems before the tests run.
This project uses the recommended rules only
(`.config/eslint/eslint.config.js`).

### [mocha](https://mochajs.org/)

The test framework. The tests in `src/test/lib/` run in a fixed order,
set by their file names.

### [expect.js](https://github.com/Automattic/expect.js)

The assertion library of the unit tests.

### [nyc](https://istanbul.js.org/)

Measures code coverage while mocha runs. The thresholds are 100 % for
lines, statements, functions and branches, per file.

### [rollup.js](https://rollupjs.org/)

Bundles the entry module `src/lib/index.js` into `build/lib/index.js`
(CommonJS, with an inline source map).

### [@rollup/plugin-commonjs](https://github.com/rollup/plugins/tree/master/packages/commonjs)

Lets Rollup bundle the CommonJS sources.

### [@rollup/plugin-terser](https://github.com/rollup/plugins/tree/master/packages/terser)

Minifies the bundle.

### [grunt-rollup](https://github.com/chrisprice/grunt-rollup)

Runs Rollup from Grunt (task `rollup`) with the configuration in
`.config/grunt/rollup.js`.

### [grunt-call-npm](https://github.com/db-developer/grunt-call-npm)

Packs `build/` into `dist/*.tgz` and installs the packed plugin for its
tests (task `call_npm`).

### [grunt-check-outdated](https://github.com/db-developer/grunt-check-outdated)

Fails if a dependency is outdated (task `check_outdated`). It is the first
step of `npx grunt test`.

### [grunt-jsdoc2md](https://github.com/db-developer/grunt-jsdoc2md)

Generates the API documentation in `docs/` from the JSDoc comments of
`src/lib/` (`npx grunt docs`).

### [grunt-jsonfile](https://github.com/db-developer/grunt-jsonfile)

Writes `build/package.json` without `devDependencies` and `scripts`
(task `jsonfile`).

### [grunt-nyc-mocha](https://github.com/db-developer/grunt-nyc-mocha)

Runs mocha with nyc from Grunt (task `nyc_mocha`). Its script
`sourcemapsupport` uses
[source-map-support](https://www.npmjs.com/package/source-map-support), so
that stack traces name the lines of the sources.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue on
[GitHub](https://github.com/db-developer/grunt-typedoc2md/issues).

[\[TOP\]](#frameworks) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-23 16:10 -->
