/**
 *  © 2024, db-developer.
 *  Licensed under the MIT license.
 *
 *  Grunt configuration of the task "call_npm": packs build/ into dist/ (npm
 *  pack --pack-destination), and installs the packed tgz into an empty
 *  project for the task "test_package".
 */

module.exports = function ( grunt, options ) {
  const { CURRENT, INSTALL } = options.STRINGS;
  const { name, version } = options.package;
  const gruntversion = grunt.file.readJSON( "node_modules/grunt/package.json" ).version;

  return {
    pack: {
      options:{
        cmd: "pack",
        args: [ `./${ options.BUILDDIR }`, "--pack-destination", `./${ options.DISTDIR }` ]
      }
    },
    [ CURRENT ]: {
      options: {
        cmd: INSTALL,
        args: [ `./${ options.DISTDIR }/${ name }-${ version }.tgz`, `grunt@${ gruntversion }`,
                "--prefix", `./${ options.PACKAGEDIR }/${ CURRENT }`,
                "--no-save", "--no-package-lock", "--no-audit", "--no-fund" ]
      }
    }
  };
};
