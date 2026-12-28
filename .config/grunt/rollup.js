/**
 *  © 2020, db-developer.
 *  Licensed under the MIT license.
 */
const path      = require( "path" );
const terser    = require( "@rollup/plugin-terser" );
const commonjs  = require( "@rollup/plugin-commonjs" );

module.exports  = function ( grunt, options ) {
  const entrypoint  = "index.js";
  const src         = path.join( options.LIBDIR, entrypoint );
  const dest        = path.join( options.BUILDDIR, options.STRINGS.LIB, entrypoint );

  return {
    options: {
      external:   [ "fs", "path" /* node packages */ ],
      format:     "cjs",
      // ignoreDynamicRequires keeps the require of typedoc (getTypeDoc) in the
      // bundle; without it, the plugin replaces the call with one that throws
      plugins:    function() { return [ commonjs({ ignoreDynamicRequires: true }), terser()]; },
      sourcemap:  "inline"
    },
    build:  { src, dest }
  }
};
