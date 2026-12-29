/**
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
// Rollup configuration of the build (task call_rollup, #57). The input and
// the output file are set by the task configuration (.config/grunt/call_rollup.js,
// option "override"), which takes them from the directories of the Gruntfile.
const commonjs  = require( "@rollup/plugin-commonjs" );

module.exports  = {
  external:   [ "node:util" ],   // the Node.js modules used in src/lib/
  // ignoreDynamicRequires keeps the require of typedoc (getTypeDoc) in the
  // bundle; without it, the plugin replaces the call with one that throws (#91)
  plugins:    [ commonjs({ ignoreDynamicRequires: true })],
  output: {
    format:     "cjs"
  }
};
