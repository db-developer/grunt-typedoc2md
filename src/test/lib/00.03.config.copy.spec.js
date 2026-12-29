/**
 *  src/test/lib/00.03.config.copy.spec.js: grunt-typedoc2md
 *
 *  Tests of the build configuration: the task 'copy:build' copies only the
 *  files that belong in the npm package.
 *
 *//*
 *  Issues:
 *  - #76 build: the npm package contains AGENTS.md and docs/
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const expect    = require( "expect.js" );
const grunt     = require( "grunt" );
const strings   = require( "../../../.config/strings" );
const pkg       = require( "../../../package.json" );

describe( "00.03.config.copy.spec.js", function () {
  const options = { BUILDDIR: "build", TASKSDIR: "src/tasks", STRINGS: strings };
  const config  = require( "../../../.config/grunt/copy.js" )( grunt, options );

  describe( "Testing the content of the npm package (#76).", function () {
    it( "'files' in package.json should list AI.md, CHANGELOG.md, tasks and lib (#76)", function () {
        expect( [ ...pkg.files ].sort()).to.eql([ "AI.md", "CHANGELOG.md", "lib", "tasks" ]);
    });
    it( "copy:build should copy only what the package contains (#76)", function () {
        // npm always packs LICENSE, README.md and package.json; Rollup writes lib/
        const allowed = [ ...pkg.files, "LICENSE", "README.md" ];
        // a dest that ends with "/" is a folder: the files keep their names there
        const copied  = grunt.task.normalizeMultiTaskFiles( config.build )
                             .flatMap(( file ) => file.dest.endsWith( "/" ) ? file.src.map(( src ) => file.dest + src )
                                                                            : [ file.dest ])
                             .map(( dest ) => dest.replace( /^build\//, "" ).split( "/" )[ 0 ]);
        expect( copied ).not.to.be.empty();
        expect( copied.filter(( entry ) => ! allowed.includes( entry ))).to.eql([ ]);
    });
  });
});
