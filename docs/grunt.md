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

## feedback

Do you feel this guide is missing essential information? Found any typos or amused by the translation? Please do not hesitate to file an issue on github!

<!-- markdownlint-configure-file { "MD033": { "allowed_elements": [ "code" ] } } -->
