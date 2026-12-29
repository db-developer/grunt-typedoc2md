# grunt-typedoc2md

convert typedoc to markdown.

[![npm version](https://img.shields.io/npm/v/grunt-typedoc2md?color=blue)](https://www.npmjs.com/package/grunt-typedoc2md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/grunt-typedoc2md/actions/workflows/ci.yml/badge.svg)

[\[BOTTOM\]](#versioning) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

`grunt-typedoc2md` is a Grunt plugin that runs [typedoc](https://typedoc.org/)
with the plugin
[typedoc-plugin-markdown](https://www.npmjs.com/package/typedoc-plugin-markdown),
so the API documentation of a TypeScript project is generated as Markdown
during a Grunt build.

## content

- Usage (see further down this page)
  - [Requirements](#requirements)
  - [Getting started guide](#getting-started)
  - [Usage and examples](#usage)
  - [Versioning](#versioning)
  - [Roadmap: goal, planned releases, known limits and ideas](docs/roadmap.md)
- Developers
  - [Testing grunt-typedoc2md](docs/grunt.md#testing)
  - [Code coverage of tests for grunt-typedoc2md](docs/grunt.md#one-test-run-with-lint-and-coverage)
  - [Build grunt-typedoc2md from scratch](docs/grunt.md#the-build-bundles-the-entry-module-with-rollup)
  - [NPM integration of grunt-typedoc2md](docs/grunt.md#tasks)
  - [Frameworks used for testing, building, etc.](docs/frameworks.md)
  - [Design decisions and why the project deviates from common practice](docs/design-decisions.md)
  - [Obsidian vault and its plugins](docs/obsidian.md)
  - [API of package grunt-typedoc2md](docs/api.index.md)

[Changelog](CHANGELOG.md)\
[Details on AI assistance during development](AI.md)

## requirements

- Node.js \>= 24
- Grunt \>= 1.3.0
- [typedoc](https://www.npmjs.com/package/typedoc) \>= 0.27.0
- [typedoc-plugin-markdown](https://www.npmjs.com/package/typedoc-plugin-markdown)
  \>= 4.3.0

Grunt, typedoc and typedoc-plugin-markdown are peer dependencies: your
project chooses their versions, and npm installs them if they are missing.
The lower bounds above are the oldest versions this plugin was tested with.
Newer versions, also new major versions, are allowed but not tested; you
use them at your own risk. If a newer typedoc offers an option that this
plugin does not know, set it in the JSON file named by the option `config`
(see [usage](#usage)): its content reaches typedoc unchanged, except for
the list `plugin` and the key `$schema`.

Every version of typedoc-plugin-markdown supports only certain versions of
typedoc, 4.3.0 for example only typedoc 0.27. Update both together.

If you update from version 1.x, add both packages to your
`devDependencies`. Without an entry there, npm chooses their versions, as
before:

```bash
npm install typedoc typedoc-plugin-markdown --save-dev
```

If Grunt reports `nodeUtil.isError is not a function`, e.g. for a target
that does not exist, your lockfile contains an old version of Grunt's
package `grunt-legacy-util`. Run `npm update grunt-legacy-util` to get at
least version 2.0.2, which supports the current Node.js.

## getting started

This guide assumes that you are familiar with the use of
[npm](https://npmjs.com "Homepage of npm") and
[grunt](https://gruntjs.com "Homepage of grunt").

Install the plugin as a development dependency:

```bash
npm install grunt-typedoc2md --save-dev
```

Once installed, load the plugin in your `Gruntfile.js`:

```javascript
grunt.loadNpmTasks( "grunt-typedoc2md" );
```

Set up the task configuration as described below (see [usage](#usage)) and
run the task:

```bash
grunt typedoc2md
```

Of course, the task can be integrated into any complex build process.

## usage

`typedoc2md` is a multi-task. Its options are read with Grunt's
`this.options()`, so they are set in the `options` of the task or of a
target; a target's `options` override those of the task.

| Option | Default | Description |
| --- | --- | --- |
| `config` | `false`: not set, the task fails | Path of a JSON file with typedoc options, relative to the current working directory. The file is read as JSON and must name the output, usually the folder `out` (see [output](#output)); the task fails if the file cannot be read or names no output. **typedoc removes the output folder before it writes**, so use a folder that contains nothing else. |
| `typedoc-plugin-markdown` | `true` | `true` adds `typedoc-plugin-markdown` to the list `plugin` of the typedoc options, `false` removes it, so typedoc creates its default output instead of Markdown. |
| `dryrun` | `DRYRUN`, else `false` | `true` only logs the typedoc options that would be used and does not run typedoc, see [dry run](#dry-run). |

The options are checked before the task does any work, also in a
[dry run](#dry-run):

| Value of the option `config` | Result |
| --- | --- |
| a non-empty string | path of the JSON file |
| not set, `undefined`, `null`, `false` | the task fails with `Missing option 'config': expected the path of a JSON file with typedoc options.` |
| any other value | the task fails with `Invalid value for option 'config': expected a non-empty string, got <value>` |

| Value of the option `typedoc-plugin-markdown` | Result |
| --- | --- |
| `true` | Markdown |
| `false` | the default output of typedoc |
| not set, `undefined`, `null` | the default `true` |
| any other value (also `"true"` and `"false"`) | the task fails with `Invalid value for option 'typedoc-plugin-markdown': expected true or false, got <value>` |

A value from the environment is a string, and the task rejects a string
instead of guessing its meaning. Convert it yourself:

```javascript
environment: { options: { "typedoc-plugin-markdown": process.env.MARKDOWN !== "false" }}   // only "false" switches it off
```

The task fails if typedoc reports an error, for example a type error in the
sources, an unknown typedoc option or an output that cannot be written
(since 1.1.0). Unless the error occurs while the output is written, the
existing folder `out` stays as it is. Warnings of typedoc do not make the
task fail. This includes the findings of the typedoc option `validation`,
for example links without a target; typedoc switches some of these checks
on by default.

Further typedoc plugins are listed in `plugin` in the JSON file given by
`config`, not in the task options. As in typedoc itself, a single plugin can
also be given as a string.

typedoc also reads its own configuration files: an options file such as
`typedoc.json` in the current working directory, and `typedocOptions` in
`package.json` and `tsconfig.json`. An option in the JSON file given by
`config` wins over the same option there. For the plugins this means:

- If the JSON file given by `config` contains `plugin`, typedoc loads this
  list. Otherwise it loads the list from its own configuration files.
- The option `typedoc-plugin-markdown` adds the markdown plugin to that list
  or removes it, wherever the list comes from.

typedoc does not know the options of a plugin that it does not load, and the
task fails if one of the files sets such an option. With
`typedoc-plugin-markdown: false`, for example, no file may set `mergeReadme`.

The following example assumes that the package
[`load-grunt-config-files`](https://www.npmjs.com/package/load-grunt-config-files)
is used. It loads a folder with one configuration file per task, for example
`grunt/typedoc2md.js`. It does not load plugins: load this plugin in your
`Gruntfile.js` with `grunt.loadNpmTasks()`, see
[getting started](#getting-started), or load all Grunt plugins of your project
with one call of
[`load-grunt-plugin-tasks`](https://www.npmjs.com/package/load-grunt-plugin-tasks).
Alternatively, the configuration can of course be written into `Gruntfile.js`.

```javascript
// file typedoc2md.js
module.exports = function ( grunt, options ) {
  return {
    options: {
      config: "./.config/typedoc/typedoc.json"             // MUST be of JSON format
    },
    always: {
    },
    other: {
      options: {
        config: "./.config/typedoc/other.typedoc.json",    // MUST be of JSON format
        "typedoc-plugin-markdown": false                   // in case you explicitly do not want markdown ;-)
      }
    }
  };
};
```

```json
{
  "entryPoints":  [ "src/index.ts" ],
  "out":          "./docs/api",
  "plugin":       [ "any-other-typedoc-plugin" ]
}
```

See the [typedoc options](https://typedoc.org/documents/Options.html) for
the settings that can be used in the JSON file. The task passes them to
typedoc as options, which differs from a file that typedoc reads itself:

| Content of the JSON file | Task `typedoc2md` | File read by typedoc |
| --- | --- | --- |
| relative paths, e.g. in `entryPoints` and `out` | start at the current working directory | start at the folder of the file |
| `extends` | not supported, the task fails with `Unknown option 'extends'` | adds the options of other files |
| `$schema`, used by editors | ignored (since 2.1.0) | ignored |

To use an existing typedoc configuration with `extends` or with paths
relative to the file, let typedoc read it: name it in the typedoc option
`options`. The JSON file given by `config` then only needs the output in
addition:

```json
{
  "options":  "./.config/typedoc/existing.typedoc.json",
  "out":      "./docs/api"
}
```

### output

These typedoc options in the JSON file given by `config` say what typedoc
writes:

| Typedoc option | Output |
| --- | --- |
| `out` | a folder with Markdown, or with the default output of typedoc if `typedoc-plugin-markdown` is `false` |
| `html`, `markdown` | a folder with HTML or Markdown; `markdown` is an option of the markdown plugin (since 2.2.0 also without `out`) |
| `json` | a JSON file (since 2.2.0 also without `out`) |
| `outputs` | a list of outputs (since 2.2.0) |
| `"emit": "none"` | none: typedoc only checks the sources, and an existing output stays as it is (since 2.2.0) |

The following example writes Markdown and HTML in one run:

```json
{
  "entryPoints":  [ "src/index.ts" ],
  "outputs":      [
    { "name": "markdown", "path": "./docs/api"  },
    { "name": "html",     "path": "./docs/html" }
  ]
}
```

typedoc uses `outputs` only if none of `out`, `html`, `json` and `markdown` is
set, be it in this file or in its own configuration files.

The task fails with `Missing property 'out' in the typedoc options` if the
file names no output: typedoc would remove its default folder `./docs`
instead. An empty path counts as no output. Only with `"emit": "none"` in
this file, no output is needed.

### dry run

A dry run only logs the typedoc options; typedoc does not run, and nothing
is written. The log shows the options of the JSON file given by `config`,
with `typedoc-plugin-markdown` already added to or removed from the list
`plugin`. typedoc's own configuration files are not read in a dry run, so
options and plugins that only they contain are not shown.

The first of these that is set decides whether the task runs dry:

1. the option `dryrun`,
2. the environment variable `DRYRUN`,
3. the default `false`.

| Value of the option `dryrun` | Result |
| --- | --- |
| `true` | dry run |
| `false` | typedoc runs, also if `DRYRUN` is `"true"` |
| not set, `undefined`, `null` | `DRYRUN` decides |
| any other value (also `"true"` and `"false"`) | the task fails with `Invalid value for option 'dryrun': expected true or false, got <value>` |

| Value of the environment variable `DRYRUN` | Result |
| --- | --- |
| `"true"` | dry run |
| `"false"` | typedoc runs |
| not set, `""` | the default `false`: typedoc runs |
| any other value (`"1"`, `"yes"`, `"TRUE"`) | the task fails with `Invalid value for environment variable 'DRYRUN': expected "true" or "false", got <value>` |

`DRYRUN` is read only if the option is not set. The variable is meant for
all db-developer Grunt plugins with a `dryrun` option, so that one
variable sends all of them into a dry run without a change to the
Gruntfile:

```bash
DRYRUN=true grunt typedoc2md
```

A target that must always run sets the option, which wins over the
variable:

```javascript
nodryrun: { options: { dryrun: false }}   // runs typedoc, also with DRYRUN=true
```

The task reads `DRYRUN` since version 1.1.0. If your environment already
sets `DRYRUN` for another tool, the task now runs dry (`"true"`) or fails
(any value but `"true"`, `"false"` and `""`). Set the option `dryrun` in
the targets, or empty the variable for the Grunt run, which counts as not
set:

```bash
DRYRUN= grunt typedoc2md
```

### overview of all modules

typedoc lists modules only if there are several entry points; with a single
entry point it lists the exports of that file instead. Name the files in
`entryPoints`, or name a folder and set `"entryPointStrategy": "expand"`
(this needs a `tsconfig.json` that includes the files):

```json
{
  "entryPoints":  [ "src/index.ts", "src/helper.ts" ],
  "out":          "./docs/overview",
  "mergeReadme":  true
}
```

Two options decide where the list of modules is written in the folder `out`:

| Option | List of modules |
| --- | --- |
| `"mergeReadme": true` | in the start page `README.md`, after the README of the project |
| `"readme": "none"` | in the start page `README.md`, without the README of the project |
| neither | in `modules.md`; the start page `README.md` contains only the README of the project and does not link the list |

`mergeReadme` is an option of `typedoc-plugin-markdown`.

## versioning

`grunt-typedoc2md` follows [Semantic Versioning](https://semver.org/).

The public interface of the plugin is:

- the task name `typedoc2md` and its registration with
  `grunt.loadNpmTasks( "grunt-typedoc2md" )`
- the options `config`, `typedoc-plugin-markdown` and `dryrun` documented
  in section [usage](#usage), together with their defaults, and the
  environment variable `DRYRUN` (see [dry run](#dry-run))
- the documented behavior: how the typedoc options are read from `config`
  and how `typedoc-plugin-markdown` is added to or removed from `plugin`,
  and that the task fails if typedoc reports an error
- the supported versions of Node.js, Grunt, typedoc and
  typedoc-plugin-markdown (see [requirements](#requirements))

Not part of the public interface:

- the modules in `src/lib/` and the API documentation generated from them
- the log messages of the task
- typedoc and typedoc-plugin-markdown themselves: their options and their
  output come with the versions your project uses

Changes are classified as follows:

- **Major:** removing or renaming the task or an option; changing a
  documented default or the documented behavior, except for a shared
  environment variable (see Minor); raising the minimum version of
  Node.js, Grunt, typedoc or typedoc-plugin-markdown (the lower bound of
  a peer dependency); moving a package from `dependencies` to
  `peerDependencies`.
- **Minor:** new options, additional accepted values for an option;
  marking an option as deprecated without removing it; reading an
  environment variable that all db-developer Grunt plugins share, such as
  `DRYRUN` (see [dry run](#dry-run)), although an environment that already
  sets it for another purpose has to change it; bug fixes that restore
  documented behavior but can make a run fail that succeeded by mistake
  before; the CHANGELOG names them.
- **Patch:** bug fixes that restore documented behavior, unless they can
  make a passing run fail (see Minor); documentation; internal changes in
  `src/lib/` and changes to build and tests that leave the public
  interface unchanged; updates of `devDependencies`.
- In doubt, a change is major.

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in
this README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).
Issues for a breaking change carry the label `breaking`.

Nothing is deprecated at the moment.

[\[TOP\]](#grunt-typedoc2md) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
