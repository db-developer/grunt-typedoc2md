// The example of the README and further targets: a dry run and typedoc
// options that cannot be read.
"use strict";

module.exports = function ( grunt ) {
  grunt.initConfig({
    typedoc2md: {
      ...require( "./typedoc2md.js" )( grunt ),
      dryrun:     { options: { dryrun: true }},
      unreadable: { options: { config: "./.config/typedoc/does-not-exist.json" }}
    }
  });

  grunt.loadNpmTasks( "grunt-typedoc2md" );
};
