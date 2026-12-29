# AGENTS.md

This file contains only what is specific to this project. It extends the base
rules for projects in the `AGENTS.md` of the developer's workspace, which
apply to all Grunt projects; topics are matched by the name of their heading.

- **Working for the project owner:** if the base rules are not in your
  context, stop and say so before you change anything.
- **Contributing from outside:** you do not need the base rules. This file and
  [docs/contributing.md](docs/contributing.md) are sufficient.

## Project

`grunt-typedoc2md` is a Grunt plugin written in CommonJS JavaScript. It
provides the multi-task `typedoc2md`, which runs typedoc with the plugin
`typedoc-plugin-markdown`. The task options are `config` (path of a JSON
file with typedoc options, read with `grunt.file.readJSON`),
`typedoc-plugin-markdown` (`true` adds the markdown plugin to the list
`plugin` of the typedoc options, any other value removes it;
`setMarkdownPlugin`) and `dryrun` (only log the typedoc options). The task
reads them with `this.options()` only; if `dryrun` is not set, the
environment variable `DRYRUN` decides (`getDryrun`). typedoc writes to
`out` of the typedoc options, or to the outputs named by `outputs`, `html`,
`json` or `markdown` (`hasTarget`); with `emit: "none"` it writes nothing.

- It is published to npm as `grunt-typedoc2md`. Consuming projects load it
  with `grunt.loadNpmTasks()`.
- Sources live in `src/`:
  - `src/tasks/tasks.js`: the Grunt entry point. It delegates to `src/lib/`.
  - `src/lib/`: the internal implementation (task registration, options,
    loading typedoc, reading the typedoc options, the plugin list).
- Tests live in `src/test/lib/`. Templates live in `src/test/templates/`
  (`index.ts`, the TypeScript source the tests document). The typedoc test
  configurations in `.config/typedoc/*.typedoc.json` use
  `src/test/templates/index.ts` as entry point and write to
  `dist/testdocs/`; they set `compilerOptions.types` to an empty list,
  because type errors in unrelated `@types` packages break the typedoc run.
  The tests of the packed plugin live in `src/test/package/`, the files of
  their empty project in `src/test/templates/package/` (see `test_package`
  under "Commands").
- `.config/grunt/typedoc2md.js` is a test configuration: the test helper
  `src/test/lib/00.00.constants.js` registers its own `typedoc2md` task and
  runs it with this configuration (target `always`) to get a real Grunt
  task object. Do not change it.
- Rollup bundles `src/lib/index.js` into `build/lib/index.js` (CommonJS,
  not minified, no source map; `node:util` stays external: a new Node.js
  built-in in `src/lib/` needs an entry under `external` in
  `.config/rollup/rollup.config.cjs`). typedoc is loaded at runtime with
  `require`; `ignoreDynamicRequires` in the same file keeps this call in the
  bundle. The task `call_rollup` of `grunt-call-rollup` runs Rollup with
  this file; the input and output file come from
  `.config/grunt/call_rollup.js`.
- `src/tasks/*.js` is copied into `build/tasks/`; `AI.md`, `CHANGELOG.md`,
  `LICENSE` and `README.md` are copied into `build/`. The copy step copies
  only what the package contains (see `files` in `package.json`; tests check
  it). `grunt-jsonfile` writes `build/package.json` from the root
  `package.json` without `scripts` and `devDependencies`; it keeps
  `peerDependencies`.
- There are no `dependencies`: the consuming project provides `typedoc`
  (`>=0.27.0`), `typedoc-plugin-markdown` (`>=4.3.0`) and `grunt`
  (`>=1.3.0`). They are peer dependencies, open upwards, and also
  devDependencies. Every version of `typedoc-plugin-markdown` supports only
  certain versions of `typedoc`: raise both lower bounds together.
- The root folder of this repository is an Obsidian vault (see
  [docs/obsidian.md](docs/obsidian.md)). Move and rename its notes through
  Obsidian, so that links stay intact.

## Commands

Node.js 24 or later is required.

- `npx grunt test`: `check_outdated`, ESLint, `clean` (removes `build/`,
  `dist/coverage/`, `src/test/tmp/` and `dist/*.tgz`), `mkdir` (`build/`,
  `dist/`, `src/test/tmp/`), `copy:test`, then `nyc_mocha` on
  `src/test/lib/**/*.spec.js`; the thresholds apply per file. It is the one
  test run, with lint and coverage. The typedoc tests take several seconds
  each.
- `npx grunt build`: ESLint, cleans `build/`, `mkdir`, copies, `jsonfile`
  writes `build/package.json`, then Rollup.
- `npx grunt docs`: ESLint, then jsdoc2md from `src/lib/` to `docs/api.md/`
  and `docs/api.index.md`.
- `npx grunt dist`: `clean:dist` removes `dist/*.tgz`, then `call_npm:pack`
  runs `npm pack ./build --pack-destination ./dist`. Run `build` first: it
  creates `dist/`, which `npm pack` does not create.
- `npx grunt test_package`: runs `dist`, installs the `.tgz` with the current
  and with the lowest supported grunt, typedoc and typedoc-plugin-markdown
  into `src/test/tmp/package/current/` and `.../lowest/`, and runs the tests
  in `src/test/package/` there. Run `build` first, and not at the same time as
  `test`, which removes `build/`. It needs network access and takes more than five
  minutes. Run it locally only to find the cause of a failure in the CI, or if
  a change concerns Windows in particular. The CI runs it before every merge
  of a change that can affect it, and the release workflow always runs it.

## Testing Guidelines

- Do not assert exact error texts of typedoc; they change between typedoc
  versions. Use regular expressions.
- The typedoc tests run the real typedoc.

## Knowledge Expansion & Persistent Memory

- The task calls the typedoc API (`Application.bootstrapWithPlugins`,
  `app.convert`, `app.validate`, `app.generateOutputs`). Check names, signatures
  and options in the installed package (`node_modules/typedoc/`,
  `node_modules/typedoc-plugin-markdown/`) and at `https://typedoc.org`. To
  debug typedoc runs, reproduce them with `bootstrapWithPlugins` in a
  `node -e` script and read the TypeScript errors.

## Security & Guardrails

The first three rules repeat base rules on purpose: they apply even if the
base rules are missing.

- Never hardcode, print or log secrets (credentials, API keys, tokens,
  `.env` contents).
- Never run destructive commands (recursive or forced deletes, formatting or
  disk commands), `git push --force`, `git reset --hard` or `git clean`.
- Never commit to `main` or `master`.
- Report vulnerabilities in `typedoc` and `typedoc-plugin-markdown` and
  their dependencies: they are peer dependencies, but the task loads them at
  runtime.
