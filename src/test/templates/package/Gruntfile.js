// The example of the README and further targets: a dry run, typedoc options
// that cannot be read, and the list of all modules with and without the
// typedoc option "mergeReadme".
"use strict";

module.exports = function ( grunt ) {
  grunt.initConfig({
    typedoc2md: {
      ...require( "./typedoc2md.js" )( grunt ),
      dryrun:     { options: { dryrun: true }},
      unreadable: { options: { config: "./.config/typedoc/does-not-exist.json" }},
      overview:   { options: { config: "./.config/typedoc/overview.typedoc.json" }},
      separate:   { options: { config: "./.config/typedoc/separate.typedoc.json" }}
    }
  });

  grunt.loadNpmTasks( "grunt-typedoc2md" );
};
