# Roadmap

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `grunt-typedoc2md` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

A thin Grunt task that writes the API documentation of a TypeScript project
as Markdown, with the typedoc options a project already has. The task checks
its own options, calls typedoc's JavaScript API and leaves everything else
to typedoc and typedoc-plugin-markdown. A run that succeeds should mean that
the documentation is complete, and a run that fails should say why.

## Current state

- The multi-task `typedoc2md` reads the typedoc options from a JSON file and
  runs typedoc in the process of Grunt, without a shell or a global
  installation.
- `typedoc-plugin-markdown` is added to the typedoc plugins by default;
  switched off, typedoc writes its own HTML. This also holds if typedoc's own
  configuration files contain a list of plugins.
- The checks of the typedoc option `validation` run, e.g. for links without a
  target; their findings are warnings.
- typedoc, typedoc-plugin-markdown and Grunt are peer dependencies, open
  upwards: the project that uses the plugin chooses their versions.
- The task checks its options before it does any work. It fails if one is
  missing or invalid, or if typedoc reports an error; the message names the
  reason.
- A dry run, switched on by the option `dryrun` or the environment variable
  `DRYRUN`, shows the typedoc options without running typedoc.
- The JSON file must name the output, because typedoc otherwise empties its
  default folder `./docs` before it writes.
- The packed plugin is tested with the current and with the lowest supported
  versions of Grunt, typedoc and typedoc-plugin-markdown, including the
  examples of the README.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 2.2.0 | minor | Outputs of typedoc | implemented, not released |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

📦 implemented, waiting for the release

<!-- volatile end -->

### 2.2.0: outputs of typedoc

- 📦 **The typedoc options `outputs` and `emit` work as on the command line of
  typedoc.** The list `outputs`, or one of the options `html`, `json` and
  `markdown`, can replace `out`, so one run can write several formats or only a
  JSON file. With `"emit": "none"`, typedoc only checks the sources and writes
  nothing
  ([#170](https://github.com/db-developer/grunt-typedoc2md/issues/170)).

## Known limits

- The typedoc options are read from a JSON file. Other formats that typedoc
  itself supports, such as `typedoc.config.js`, cannot be used.
- Relative paths in this JSON file start at the current working directory,
  not at the folder of the file, and `extends` is not supported. A file that
  needs either can be named in the typedoc option `options` (see
  [usage](../README.md#usage)).
- A dry run does not read typedoc's own configuration files, so it does not
  show options and plugins that only they contain.
- typedoc lists modules only if there are several entry points (see
  [overview of all modules](../README.md#overview-of-all-modules)).
- typedoc empties the output folder before it writes. If an error occurs
  while the output is written, the old documentation is gone.
- The task runs typedoc once. typedoc's watch mode is not supported.
- Warnings of typedoc never make the task fail, also not with the typedoc
  options `treatWarningsAsErrors` and `treatValidationWarningsAsErrors`: only
  typedoc's command line evaluates them.
- Newer versions of Node.js and Grunt are allowed without an upper bound,
  but not tested.

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
