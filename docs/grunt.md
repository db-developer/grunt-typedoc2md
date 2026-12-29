[Back to README.md](../README.md)

# make targets of Gruntfile.js and package.json

This guide assumes, that you are familiar with the use of [git](https://git-scm.com/ "Homepage of GIT"), [npm](https://npmjs.com "Homepage of npm") and [grunt](https://gruntjs.com "Homepage of grunt").

1. git fork [grunt-typedoc2md plugin for grunt](https://github.com/db-developer/grunt-typedoc2md) (<https://github.com/db-developer/grunt-typedoc2md.git>)
2. cd into the forked grunt-typedoc2md directory
3. open a shell
4. make sure your environment knows about the path to Node.js (version 24 or later)
5. run <code>npm ci</code>

## testing

The code of grunt-typedoc2md is tested with [mocha](https://mochajs.org/ "Homepage of mocha") and [expect.js](https://github.com/Automattic/expect.js); [nyc](https://istanbul.js.org/ "Homepage of istanbul") measures the code coverage in the same run. The tests are located in the directory <code>src/test/lib</code>, the TypeScript sources they document in <code>src/test/templates</code>.
Open a shell to run the tests, make sure the environment is set, cd into the forked grunt-typedoc2md directory and run: <code>grunt test</code>.
Before the tests, the task checks for outdated devDependencies (<code>check_outdated</code>, which needs network access) and lints the code with ESLint.
<code>grunt test</code> is the one test run, with lint and coverage: there is no task that runs the tests in <code>src/test/lib</code> without one of them. The coverage thresholds are 100 % for lines, statements, functions and branches, for each file. The report is written to the directory <code>dist/coverage</code>.

These tests load the sources in <code>src/lib</code>. <code>grunt test_package</code> tests the package that is published: it packs <code>build</code> into <code>dist</code>, installs the <code>.tgz</code> into two empty projects in <code>src/test/tmp/package</code>, and runs the plugin there through Grunt: <code>current</code> with the versions of grunt, typedoc and typedoc-plugin-markdown that this project uses, and <code>lowest</code> with the lowest versions that <code>peerDependencies</code> allows. Run <code>grunt build</code> first; the task needs network access. Its tests are located in <code>src/test/package</code>, the files of the empty project in <code>src/test/templates/package</code>. CI and the release workflow run this task.

## api docs

Open a shell to run generation of api docs. Make sure the environment is set, cd into the forked grunt-typedoc2md directory and run: <code>grunt docs</code>.
jsdoc2md generates the API documentation from the JSDoc comments in <code>src/lib</code> into the directory <code>docs/api.md</code>, with the index <code>docs/api.index.md</code>.

## building

<code>grunt build</code> lints the code, bundles <code>src/lib</code> with Rollup and writes the package, including its <code>package.json</code>, into the directory <code>build</code>.
<code>grunt dist</code> packs <code>build</code> into <code>dist/grunt-typedoc2md-&lt;version&gt;.tgz</code>; run <code>grunt build</code> first.
<code>grunt all</code> runs <code>test</code>, <code>docs</code>, <code>build</code> and <code>dist</code>.

## npm integration

All grunt tasks can be run by npm. See the <code>scripts</code> section of <code>package.json</code>. Open a shell, make sure the environment is set, cd into the forked grunt-typedoc2md directory and run:

- <code>npm run all</code> for a complete run of <code>grunt all</code> (tests, api docs, build and package).
- <code>npm run build</code> for building the package into <code>build</code>.
- <code>npm run docs</code> for generating the api docs.
- <code>npm run test</code> for running tests.

## tested platforms

The package is developed on Windows, and its tests pass there before
every commit. The CI runs them again on Linux. It has no Windows job,
because a change reaches the repository only after its tests passed on
Windows. Other platforms are not tested.

## system-neutral paths

The tests run on Windows and on Linux (see
[Tested platforms](#tested-platforms)). Paths are therefore kept
system-neutral:

- File system paths that come from outside (task options, the current
  working directory, Grunt) are built with `path.join` or `path.resolve`,
  never with a hand-written separator.
- Paths that the plugin or its build composes from fixed relative segments,
  and that may become part of a glob pattern, are built with
  `path.posix.join`, for example the directories in `Gruntfile.js`.
- Glob patterns and paths in generated output (Markdown links, the API
  index) always use `/`.
- Code that splits input paths accepts `/` and `\`, and its tests cover
  both forms.

Why `path.posix.join`: `path.join` joins with the separator of the platform
it runs on, whatever separators it gets. On Windows,
`path.join("src", "tasks") + "/*.js"` becomes `src\tasks/*.js`, on Linux
`src/tasks/*.js`. In a glob pattern, `\` does not separate directories but
escapes the next character. Grunt still matches such a pattern, because its
glob library turns every `\` into `/` on Windows; newer glob libraries do
not, and the CI on Linux never sees the difference. `path.posix.join`
always joins with `/`, which Node.js accepts in file system paths on every
platform, so the result works as a path and as the start of a glob pattern.
It does not understand Windows paths with drive letters or backslashes, so
it is used only for segments the project defines itself.

## feedback

Do you feel this guide is missing essential information? Found any typos or amused by the translation? Please do not hesitate to file an issue on github!

<!-- markdownlint-configure-file { "MD033": { "allowed_elements": [ "code" ] } } -->
