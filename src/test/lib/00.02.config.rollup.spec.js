/**
 *  src/test/lib/00.02.config.rollup.spec.js: grunt-typedoc2md
 *
 *  Tests of the build configuration: the Rollup configuration of the bundle
 *  build/lib/index.js.
 *
 *//*
 *  Issues:
 *  - #78 build: drop minifying and the source map of the bundle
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

describe( "00.02.config.rollup.spec.js", function () {
  const options = { BUILDDIR: "build", LIBDIR: "src/lib", STRINGS: strings };
  const config  = require( "../../../.config/grunt/rollup.js" )( grunt, options );

  describe( "Testing the Rollup configuration of the build.", function () {
    it( "should use the plugin commonjs only (#78)", function () {
        const names = config.options.plugins().map(( plugin ) => plugin.name );
        expect( names ).to.eql([ "commonjs" ]);
    });
    it( "should write CommonJS without a source map (#78)", function () {
        expect( config.options.format    ).to.be( "cjs"     );
        expect( config.options.sourcemap ).to.be( undefined );
    });
    it( "should not need the devDependency '@rollup/plugin-terser' (#78)", function () {
        expect( pkg.devDependencies ).not.to.have.key( "@rollup/plugin-terser" );
    });
  });
});
