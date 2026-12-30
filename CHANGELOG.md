# Changelog

[\[BOTTOM\]](#001---2024-07-12) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [2.2.1] - \<date\>

### Changed

- The example in the README uses `load-grunt-config-files` instead of
  `load-grunt-config`, which is no longer maintained (#178)
- The README names `load-grunt-plugin-tasks` as the way to load all Grunt
  plugins of a project with one call (#180)
- `README.md`, `AI.md` and `CHANGELOG.md` no longer link to `AGENTS.md`, which
  is no longer part of the repository (#190)

## [2.2.0] - 2026-12-29

### Added

- The JSON file named by `config` can name the output with the typedoc options
  `outputs`, `html`, `json` or `markdown` instead of `out`, for example to
  write Markdown and HTML in one run, or only a JSON file. Before, the task
  failed without `out` (#170)

### Fixed

- The typedoc option `emit` with the value `none` has an effect: typedoc checks
  the sources and writes nothing. Before, the task wrote the output and
  removed what was in the output folder. If the JSON file named by `config`
  contains `"emit": "none"`, it does not have to name an output (#170)

## [2.1.0] - 2026-12-29

### Changed

- A failing task passes its error on to Grunt: the warning names the reason,
  and `--stack` shows where the error occurred (#145)

### Fixed

- The checks of the typedoc option `validation` run, for example for links
  without a target; before, the option had no effect. typedoc switches some
  of the checks on by default, so you may see new warnings without a change
  of your configuration. Warnings do not make the task fail, but an error
  that a typedoc plugin reports during these checks does: a run with such a
  plugin that succeeded by mistake fails now (#150)
- The option `typedoc-plugin-markdown` decides about the output format also if
  `typedoc.json`, `package.json` or `tsconfig.json` contains a list `plugin`.
  Before, this list replaced the one of the task, and typedoc could write HTML
  instead of Markdown or the reverse. Such a list still counts if the JSON
  file named by `config` has no `plugin`, as for every other typedoc option.
  typedoc does not know the options of a plugin that it does not load, so a
  run that succeeded before can fail in two cases: `typedoc-plugin-markdown`
  is `false`, and one of the files sets an option of the markdown plugin such
  as `mergeReadme`; or the file named by `config` has a list `plugin`, and
  another file lists a further plugin and sets an option of it (#151)
- A typedoc option `plugin` that is a string is treated as a list with one
  entry, as typedoc does. Before, the task replaced the string, so the plugin
  was not loaded, and with `typedoc-plugin-markdown: false` the string
  `"typedoc-plugin-markdown"` was not removed. A run that succeeded by mistake
  can fail now if the plugin cannot be loaded or reports an error (#154)
- The key `$schema` in the JSON file named by `config` is ignored, as typedoc
  does; before, the task failed with `Unknown option '$schema'`. `README.md`
  says that relative paths in this file start at the current working
  directory, that `extends` is not supported, and how to use an existing
  typedoc configuration that needs either (#157)
- A dry run, and a run with `--verbose`, logs the list `plugin` with
  `typedoc-plugin-markdown` added or removed, as the task passes it to
  typedoc; before, it logged the list of the JSON file. `README.md` says that
  a dry run does not show what only typedoc's own configuration files
  contain (#159)

## [2.0.1] - 2026-12-29

### Changed

- `lib/index.js` is no longer minified and no longer contains an inline
  source map: the code in `node_modules` is readable, with its doc comments,
  and the file is smaller (#78)
- The package no longer contains `AGENTS.md` and `docs/`: they address
  people who work on the repository, and the API pages document internal
  modules that the package ships only as a bundle. The links from
  `README.md` lead to the repository (#76)
- `AI.md` names all AI tools used during the development: GitHub Copilot and
  Ollama were missing in the list of tools, Ollama also in the development
  environment (#45)
- `CHANGELOG.md` follows the current template of the db-developer packages:
  the introduction says what is recorded, and `[Unreleased]` has all six
  categories of Keep a Changelog (#43)

## [2.0.0] - 2026-12-29

### Changed

- **Breaking:** requires Grunt 1.3.0, typedoc 0.27.0 and
  typedoc-plugin-markdown 4.3.0 or later. The three are peer dependencies,
  open upwards: your project chooses their versions; npm installs them if
  they are missing. Newer versions, also new major versions, are allowed
  but not tested. Before, typedoc and typedoc-plugin-markdown were
  dependencies in any version. To update, add both to your
  `devDependencies` (#66)
- **Breaking:** the options `typedoc-plugin-markdown` and `dryrun` accept only
  `true` and `false`; `undefined` and `null` still count as not set. Any
  other value makes the task fail before it does any work, also strings
  such as `"true"` and `"false"`. Before, such a value of
  `typedoc-plugin-markdown` had the effect of `false`, and one of `dryrun`
  was ignored (#114)

## [1.1.0] - 2026-12-29

### Added

- The environment variable `DRYRUN` switches on the dry run, as in the other
  db-developer Grunt plugins; the option `dryrun` wins over it. If your
  environment already sets `DRYRUN` for another tool, see the README,
  section "dry run" (#77)

### Changed

- The README, section "versioning", classifies reading an environment
  variable that all db-developer Grunt plugins share as a minor change (#82)
- The README, section "versioning", states that a breaking change is
  announced: a minor release marks it as deprecated before a major release
  makes it (#83)

### Deprecated

- `typedoc` and `typedoc-plugin-markdown` as dependencies of this package:
  they become peer dependencies with 2.0.0, so your project chooses their
  versions (#66)
- Grunt versions before 1.3.0: 2.0.0 requires Grunt 1.3.0 or later (#66)
- Values of the option `typedoc-plugin-markdown` other than `true` and
  `false`: they still have the effect of `false`; from 2.0.0 on, the task
  fails (#114)
- Values of the option `dryrun` other than `true` and `false`: they still count
  as not set; from 2.0.0 on, the task fails (#114)

### Fixed

- The task fails if typedoc reports an error, for example a type error in
  the sources; before, it ended successfully although the documentation was
  missing or incomplete. Builds that succeeded by mistake fail now (#100)
- A missing or invalid option `config` makes the task fail with a message
  that names the option; a dry run fails as well, also if the file cannot be
  read or does not name `out`. Before, the message named `out`, and a dry
  run succeeded (#113)
- The option `typedoc-plugin-markdown` applies its default for `null`
  instead of failing (#113)

## [1.0.1] - 2026-12-28

### Added

- `docs/obsidian.md` explains the Obsidian vault and its plugins; the
  plugin folders carry their license texts (#35)

### Changed

- The package has the keyword `gruntplugin`, so it is found among the Grunt
  plugins on npm (#84)
- `package.json` names the maintainer as `author`, as a string without
  `url`; `homepage` is `https://www.slashlib.org/grunt-typedoc2md`, as in
  all db-developer Grunt plugins (#72)

### Fixed

- The published package loads typedoc; before, every run failed with
  `missing dependency 'typedoc'` (#91)
- The task writes Markdown again if `typedoc-plugin-markdown` is `true`;
  with current versions of typedoc it wrote HTML (#92)
- The task fails with a clear message if the typedoc options do not name
  the folder `out` (#92)

## [1.0.0] - 2026-12-11

### Added

- `AI.md` to document the use of AI in the development of this project
- `AGENTS.md` with the instructions for coding agents, adapted to this
  plugin (#5)
- GitHub workflows on Node.js 24, as in the other grunt plugins: CI runs
  `grunt test` with coverage and `grunt build`; release checks that the
  version matches the release tag and is not yet on npm, packs `build/` with
  `grunt dist` and publishes that `.tgz`
- Build & Test badge of the CI workflow

### Changed

- Moved the configuration folder from `.conf/` to `.config/`
- `README.md` and `CHANGELOG.md` follow the templates of the documentation
  conventions (order of title, badges and navigation; complete navigation
  lines)
- Removed the badges for Travis CI and codecov, and the Travis CI
  configuration (`.travis.yml`)
- Removed the dependencies badge: its data source, Libraries.io, was shut
  down (#6)
- Removed the unused webpack build: the task `webpack_build`, its
  configuration and the devDependencies `webpack`, `grunt-webpack` and
  `babel-loader`; `grunt build` bundles with Rollup
- Removed the legacy ESLint configuration in `.config/vscode/`; the VS Code
  ESLint extension uses `.config/eslint/eslint.config.js`
- **Breaking:** requires Node.js 24 or later (`engines.node` is now `>=24`)
- Updated all devDependencies to their latest versions, among them
  `@babel/core` 8, `grunt-eslint` 27 (ESLint 10), `grunt-jsdoc2md` 2,
  `grunt-nyc-mocha` 2 and `grunt-call-npm` 1
- Added `@eslint/js` and `globals` as devDependencies (required by the ESLint
  configuration since ESLint 10)
- Moved the GitLab CI configuration from `.gitlab-ci.yml` to
  `.gitlab/workflows/ci.yml` and set its image to `node:24-alpine`
- ESLint lints the whole code base (`Gruntfile.js`, `.config/`, `src/`), not
  only `src/lib/`, with separate config sections for production code,
  tests (mocha globals) and tool configuration; `ignores` is a global
  ignore now. Fixed the findings: an octal literal and an unused variable
  in `.config/grunt/`, unused bindings in the tests (#2)
- The typedoc test configurations set `compilerOptions.types` to an empty
  list, so type packages in `node_modules/@types` (e.g. `@types/gensync` of
  `@babel/core` 8) no longer break the test runs
- Removed the unused `move` task configuration (`.config/grunt/move.js`)
  and its string; `grunt dist` packs `build/` into `dist/` with
  `npm pack --pack-destination` (#9)
- Updated the devDependencies `grunt-call-npm` 2, `grunt-check-outdated` 2,
  `grunt-jsonfile` 2, `grunt-jsdoc2md` 2.0.1 and `@rollup/plugin-commonjs`
  29.1.1; `grunt test` starts with `check_outdated` and fails while a
  devDependency is outdated (#10)
- Moved the tests from `src/test/any/` to `src/test/lib/` and the test
  templates from `src/test/template/` to `src/test/templates/`, as in the
  other grunt plugins (#11)
- Text files are checked out with LF on every platform
  (`* text=auto eol=lf` in `.gitattributes`). The sources no longer have
  CRLF on Windows, so the generated API documentation no longer contains
  lone CRs: Git treats it as text again and shows its diffs (#13)
- The package contains `AGENTS.md`, `AI.md` and `CHANGELOG.md` (`files` in
  `package.json`); `grunt build` copies all Markdown files of the root and
  `LICENSE` into `build/` (#14)
- `README.md` has the sections "Requirements" (replaces "prerequisites")
  and "Versioning" and documents the options `config`,
  `typedoc-plugin-markdown` and `dryrun` with their defaults; the navigation
  lines of `README.md` and `AI.md` are complete and sorted. `docs/grunt.md`
  describes the current layout, tasks and npm scripts, `frameworks.md` lists
  jsdoc, `contributing.md` names this project; all hand-written Markdown
  files, including the issue templates in `.github/`, are lint-clean (#15)

### Fixed

- The ESLint target names `Gruntfile.js` instead of `gruntfile.js`, so the
  Gruntfile is linted on case-sensitive file systems (#1)
- ESLint parses the CommonJS sources as `commonjs` instead of `module`:
  `ecmaVersion` and `sourceType` moved from `parserOptions` to
  `languageOptions`, where ESLint's flat config reads them (#3)
- The usage example in `README.md` set the options directly in a target,
  where the task does not read them; it now sets them in the target's
  `options`. It also passed `plugin` as a task option, which the task
  ignores: further typedoc plugins belong in the JSON file given by
  `config` (#15)
- `"typedoc-plugin-markdown": false` removed the last plugin of `plugin` in
  the typedoc options when `typedoc-plugin-markdown` was not listed; it now
  removes only `typedoc-plugin-markdown`. The plugin handling moved into the
  function `setMarkdownPlugin` (#23)
- The task description of `typedoc2md` (shown by `grunt --help`) was
  `Check package.json for dependencies`, copied from grunt-check-outdated;
  it is now `Convert typedoc to markdown` (#24)

## [0.0.3] - 2024-07-12

Some minor fixes

## [0.0.2] - 2024-07-12

Some minor fixes

## [0.0.1] - 2024-07-12

Initial version

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-17 21:44" } -->
