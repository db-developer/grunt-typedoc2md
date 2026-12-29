/**
 *  src/test/lib/00.02.config.rollup.spec.js: grunt-typedoc2md
 *
 *  Tests of the build configuration: the task 'call_rollup' and the Rollup
 *  configuration file it loads.
 *
 *  Covers:
 *  - the configuration of the task call_rollup
 *  - the Rollup configuration file: input, output, plugins, external
 *    modules, and the error for a missing file
 *  - the bundle that Rollup generates with it (in memory, nothing is written)
 *
 *//*
 *  Issues:
 *  - #57 chore: check replacing grunt-rollup with grunt-call-rollup
 *  - #78 build: drop minifying and the source map of the bundle
 *  - #91 fix: the published package cannot load TypeDoc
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

const fs        = require( "node:fs"   );
const path      = require( "node:path" );
const expect    = require( "expect.js" );
const grunt     = require( "grunt" );
const strings   = require( "../../../.config/strings" );
const pkg       = require( "../../../package.json" );

describe( "00.02.config.rollup.spec.js", function () {
  const options = { BUILDDIR: "build", CONFDIR: ".config", LIBDIR: "src/lib", STRINGS: strings };
  const config  = require( "../../../.config/grunt/call_rollup.js" )( grunt, options );

  describe( "Testing the configuration of the task 'call_rollup' (#57).", function () {
    it( "should name an existing Rollup configuration file (#57)", function () {
        expect( config.options.config ).to.be( ".config/rollup/rollup.config.cjs" );
        expect( fs.existsSync( config.options.config )).to.be( true );
    });
    it( "should take the input and the output file from LIBDIR and BUILDDIR (#57)", function () {
        expect( config.build.options.override ).to.eql({ input: "src/lib/index.js",
                                                         file:  "build/lib/index.js" });
    });
    it( "should not need the devDependency '@rollup/plugin-terser' (#78)", function () {
        expect( pkg.devDependencies ).not.to.have.key( "@rollup/plugin-terser" );
    });
  });

  describe( "Testing the Rollup configuration file with Rollup's loadConfigFile (#57).", function () {
    let loaded         = undefined;
    let loadConfigFile = undefined;

    before( function ( done ) {
      // the first start loads Rollup from a cold file cache and may take longer
      // than mocha's default of 2 seconds
      this.timeout( 20000 );
      loadConfigFile = require( "rollup/loadConfigFile" ).loadConfigFile;
      loadConfigFile( path.resolve( config.options.config ), config.build.options.override )
        .then(( value ) => { loaded = value; done(); })
        .catch(( error ) => { done( error ); });
    });

    it( "should load one bundle without warnings (#57)", function () {
        expect( loaded.options ).to.have.length( 1 );
        expect( loaded.warnings.count ).to.be( 0 );
    });
    it( "should fail if the configuration file does not exist (#57)", function ( done ) {
        loadConfigFile( path.resolve( ".config/rollup/missing.config.cjs" ), { })
          .then(( value ) => { done( new Error( "Should be rejected!" )); },
                ( error ) => {
                  expect( error ).to.be.an( Error );
                  expect( error.message ).to.contain( "missing.config.cjs" );
                  done();
           })
          .catch(( error ) => { done( error ); });
    });
    it( "should bundle src/lib/index.js and keep the Node.js module it uses external (#57)", function () {
        const bundle = loaded.options[ 0 ];
        expect( bundle.input ).to.be( "src/lib/index.js" );
        expect( bundle.external ).to.eql([ "node:util" ]);
    });
    it( "should use the plugin commonjs only (#78)", function () {
        // loadConfigFile adds the plugin "stdin" of Rollup's command line itself
        const names = loaded.options[ 0 ].plugins.map(( plugin ) => plugin.name )
                                                 .filter(( name ) => name !== "stdin" );
        expect( names ).to.eql([ "commonjs" ]);
    });
    it( "should write build/lib/index.js as CommonJS without a source map (#78)", function () {
        const output = loaded.options[ 0 ].output;
        expect( output ).to.have.length( 1 );
        expect( output[ 0 ].file      ).to.be( "build/lib/index.js" );
        expect( output[ 0 ].format    ).to.be( "cjs"    );
        expect( output[ 0 ].sourcemap ).to.be( undefined );
    });
    it( "should keep the call that loads typedoc in the bundle, without warnings (#91)", function ( done ) {
        this.timeout( 20000 );
        const warnings = [ ];
        const input    = { ...loaded.options[ 0 ], onwarn: ( warning ) => { warnings.push( warning.message ); }};
        require( "rollup" ).rollup( input )
          .then(( bundle ) => bundle.generate( loaded.options[ 0 ].output[ 0 ])
                                    .then(( result ) => bundle.close().then(() => result )))
          .then(( result ) => {
             const code = result.output[ 0 ].code;
             expect( code ).to.contain( "Promise.resolve( require( pkg ))" );
             expect( code ).not.to.contain( "Could not dynamically require" );
             expect( warnings ).to.eql([ ]);
             done();
           })
          .catch(( error ) => { done( error ); });
    });
  });
});
