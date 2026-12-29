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
  switched off, typedoc writes its own HTML.
- The JSON file must name the output folder, because typedoc empties this
  folder before it writes.
- The packed plugin is tested with the current and with the lowest supported
  versions of Grunt, typedoc and typedoc-plugin-markdown, including the
  examples of the README.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 1.1.0 | minor | failures become visible, dry run by environment variable | implemented, not released |
| 2.0.0 | major | peer dependencies, checked options | announced |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

📦 implemented, not released yet

<!-- volatile end -->

### 1.1.0: failures become visible

- 📦 **Errors of typedoc make the task fail.** Before, the task succeeded
  although the documentation was missing or incomplete. Builds that
  succeeded by mistake fail afterwards ([#100](https://github.com/db-developer/grunt-typedoc2md/issues/100)).
- 📦 **A missing or invalid `config` is named.** The task fails with a
  message that names the option, also in a dry run ([#113](https://github.com/db-developer/grunt-typedoc2md/issues/113)).
- 📦 **`DRYRUN=true` switches on the dry run.** The environment variable
  works as in the other db-developer Grunt plugins; the option `dryrun`
  wins over it ([#77](https://github.com/db-developer/grunt-typedoc2md/issues/77)).

### 2.0.0: peer dependencies and checked options

- **typedoc, typedoc-plugin-markdown and Grunt become peer dependencies.**
  Your project chooses their versions, also new major versions. Deprecated
  since 1.1.0. To prepare, add typedoc and typedoc-plugin-markdown to your
  `devDependencies` and use Grunt 1.3.0 or later ([#66](https://github.com/db-developer/grunt-typedoc2md/issues/66)).
- **Invalid values of `typedoc-plugin-markdown` and `dryrun` make the task
  fail.** Values other than `true` and `false` are silently accepted today.
  Deprecated since 1.1.0. To prepare, use only `true` and `false`
  ([#114](https://github.com/db-developer/grunt-typedoc2md/issues/114)).

## Known limits

- The typedoc options are read from a JSON file. Other formats that typedoc
  itself supports, such as `typedoc.config.js`, cannot be used.
- typedoc lists modules only if there are several entry points (see
  [overview of all modules](../README.md#overview-of-all-modules)).
- typedoc empties the output folder before it writes. If an error occurs
  while the output is written, the old documentation is gone.
- The task runs typedoc once. typedoc's watch mode is not supported.
- Warnings of typedoc never make the task fail, also not with the typedoc
  option `treatWarningsAsErrors`: only typedoc's command line evaluates it.
- Newer versions of Node.js and Grunt are allowed without an upper bound,
  but not tested.

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
