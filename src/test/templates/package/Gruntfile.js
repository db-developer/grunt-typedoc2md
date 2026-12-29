// The examples of the README (targets 'always' and 'other' in typedoc2md.js,
// 'nodryrun' in section "dry run", 'environment') and further targets: a dry
// run, options with an invalid value, typedoc options that are missing or
// cannot be read, a source with a type error, the list of all modules with
// and without the typedoc option "mergeReadme", and the typedoc options
// "outputs" and "emit".
"use strict";

module.exports = function ( grunt ) {
  grunt.initConfig({
    typedoc2md: {
      ...require( "./typedoc2md.js" )( grunt ),
      dryrun:      { options: { dryrun: true }},
      nodryrun:    { options: { dryrun: false }},
      environment: { options: { "typedoc-plugin-markdown": process.env.MARKDOWN !== "false" }},
      wrongdryrun: { options: { dryrun: "false" }},
      wrongplugin: { options: { "typedoc-plugin-markdown": "false" }},
      noconfig:    { options: { config: false }},
      unreadable:  { options: { config: "./.config/typedoc/does-not-exist.json" }},
      broken:      { options: { config: "./.config/typedoc/broken.typedoc.json" }},
      overview:    { options: { config: "./.config/typedoc/overview.typedoc.json" }},
      separate:    { options: { config: "./.config/typedoc/separate.typedoc.json" }},
      outputs:     { options: { config: "./.config/typedoc/outputs.typedoc.json" }},
      emit:        { options: { config: "./.config/typedoc/emit.typedoc.json" }}
    }
  });

  grunt.loadNpmTasks( "grunt-typedoc2md" );
};
