/**
 *  src/test/lib/00.04.readme.spec.js: grunt-typedoc2md
 *
 *  Tests of the code examples in README.md. The tests of the packed plugin run
 *  copies of the JavaScript examples (src/test/templates/package/), so an
 *  example and its copy have to be the same. The JSON examples contain typedoc
 *  options, which typedoc itself checks.
 *
 *//*
 *  Issues:
 *  - #166 ci: run the tests only for changes that can affect them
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
const typedoc   = require( "typedoc"   );

const ROOT      = path.resolve( __dirname, "../../.." );
const TEMPLATES = path.join( ROOT, "src/test/templates/package" );

/** Returns the code blocks of a language in a Markdown text. */
function getBlocks( markdown, language ) {
  return [ ...markdown.matchAll( /^```(\w+)\r?\n([\s\S]*?)^```/gm )]
         .filter(([ , name ]) => name === language )
         .map(([ , , code ]) => code );
}

/** Returns JavaScript code without comments and white space, to compare it with other code. */
function normalize( code ) {
  return code.replace( /\/\/.*$/gm, "" ).replace( /\s+/g, "" );
}

/** Sets the typedoc options of a JSON text; typedoc throws an error for an unknown option or a wrong value. */
function setOptions( app, json ) {
  for ( const [ name, value ] of Object.entries( JSON.parse( json ))) { app.options.setValue( name, value ); }
}

describe( "00.04.readme.spec.js", function () {
  const readme = fs.readFileSync( path.join( ROOT, "README.md" ), "utf8" );

  describe( "Testing the JavaScript examples of the README (#166).", function () {
    const copies   = normalize([ "Gruntfile.js", "typedoc2md.js" ].map(( file ) => fs.readFileSync( path.join( TEMPLATES, file ), "utf8" ))
                                                                  .join( "\n" ));
    const examples = getBlocks( readme, "javascript" );

    it( "should find examples", function () {
        expect( examples ).not.to.be.empty();
    });
    examples.forEach(( example, index ) => {
      it( `example ${ index + 1 } should be the same as its copy in the test templates`, function () {
          expect( copies ).to.contain( normalize( example ));
      });
      it( `example ${ index + 1 } should differ from its copy, if it is changed`, function () {
          expect( copies ).not.to.contain( normalize( example.replace( /[({]/, "$&changed" )));
      });
    });
  });

  describe( "Testing the JSON examples of the README (#166).", function () {
    const examples = getBlocks( readme, "json" );
    let   app;

    before( function ( done ) {
      this.timeout( 40000 );
      typedoc.Application.bootstrapWithPlugins({ plugin: [ "typedoc-plugin-markdown" ]}, [ ])
        .then(( value ) => { app = value; done(); })
        .catch(( error ) => { done( error ); });
    });

    it( "should find examples", function () {
        expect( examples ).not.to.be.empty();
    });
    examples.forEach(( example, index ) => {
      it( `example ${ index + 1 } should contain only options and values that typedoc accepts`, function () {
          expect(() => { setOptions( app, example ); }).not.to.throwException();
      });
    });
    for ( const [ title, json ] of [[ "an unknown option",  "{ \"nosuchoption\": true }"         ],
                                    [ "an invalid value",   "{ \"entryPointStrategy\": \"any\" }" ],
                                    [ "a syntax error",     "{ \"out\": }"                       ]]) {
      it( `an example with ${ title } should fail`, function () {
          expect(() => { setOptions( app, json ); }).to.throwException();
      });
    }
  });
});
