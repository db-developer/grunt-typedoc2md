// The examples of the README (targets 'always' and 'other' in typedoc2md.js,
// 'nodryrun' in section "dry run") and further targets: a dry run, an invalid
// value of the option "dryrun", typedoc options that are missing or cannot be
// read, a source with a type error, and the list of all modules with and without the typedoc
// option "mergeReadme".
"use strict";

module.exports = function ( grunt ) {
  grunt.initConfig({
    typedoc2md: {
      ...require( "./typedoc2md.js" )( grunt ),
      dryrun:     { options: { dryrun: true }},
      nodryrun:   { options: { dryrun: false }},
      invalid:    { options: { dryrun: "true" }},
      noconfig:   { options: { config: false }},
      unreadable: { options: { config: "./.config/typedoc/does-not-exist.json" }},
      broken:     { options: { config: "./.config/typedoc/broken.typedoc.json" }},
      overview:   { options: { config: "./.config/typedoc/overview.typedoc.json" }},
      separate:   { options: { config: "./.config/typedoc/separate.typedoc.json" }}
    }
  });

  grunt.loadNpmTasks( "grunt-typedoc2md" );
};
