/**
 *  © 2019, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

const path          = require( "path"            );
const strings       = require( "./.config/strings" );

const env = {
  APIDIR:       path.join( `${ strings.DOCS }`, `${ strings.API }.md`  ),
  BUILDDIR:     `${ strings.BUILD }`,
  CONFDIR:      `${ strings.DOT   }${ strings.CONFIG }`,
  COVERAGEDIR:  path.join( `${ strings.DIST }`, `${ strings.COVERAGE }` ),
  DOCSDIR:      `${ strings.DOCS  }`,
  DISTDIR:      `${ strings.DIST  }`,
  LIBDIR:       path.join( `${ strings.SRC  }`, `${ strings.LIB }`     ),
  PACKAGEDIR:   path.posix.join( `${ strings.SRC  }`, `${ strings.TEST  }`, `${ strings.TMP }`, `${ strings.PACKAGE }` ),
  PKGTESTDIR:   path.posix.join( `${ strings.SRC  }`, `${ strings.TEST  }`, `${ strings.PACKAGE }` ),
  SRCDIR:       `${ strings.SRC   }`,
  STRINGS:      strings,
  TASKSDIR:     path.join( `${ strings.SRC  }`, `${ strings.TASKS }`   ),
  TEMPLATEDIR:  path.join( `${ strings.SRC  }`, `${ strings.TEST  }`, `${ strings.TEMPLATES }` ),
  TESTDIR:      path.join( `${ strings.SRC  }`, `${ strings.TEST  }`, `${ strings.LIB }` ),
  TMPDIR:       path.join( `${ strings.SRC  }`, `${ strings.TEST  }`, `${ strings.TMP }` )
};

const GRUNTCONFDIR = path.join( process.cwd(), env.CONFDIR, strings.GRUNT );

module.exports = function( grunt ) {

  require( "load-grunt-config" )( grunt, { configPath: GRUNTCONFDIR, data: env });
  require( "load-grunt-tasks"  )( grunt );

  // run lint and all tests by default before packaging
  grunt.registerTask( strings.ALL,     [ strings.TEST, strings.DOCS, strings.BUILD,
                                         strings.DIST ]);

  // run lint and all tests by default before packaging
  grunt.registerTask( strings.BUILD,   [ strings.ESLINT,   `${ strings.CLEAN }:build`,
                                         strings.MKDIR,    `${ strings.COPY  }:build`,
                                         strings.JSONFILE,  strings.BUILDRO ]);

  grunt.registerTask( strings.BUILDRO, [ strings.ROLLUP    ]);

  // run coverage
  grunt.registerTask( strings.COVERAGE, [ strings.ESLINT, strings.CLEAN, strings.MKDIR,
                                          `${ strings.NYCMOCHA }:${ strings.TESTCOVER }` ]);

  // run default
  grunt.registerTask( strings.DEFAULT, [ strings.ALL ]);

  // run dist: clean dist and pack build into dist (npm pack --pack-destination)
  grunt.registerTask( strings.DIST,    [ `${ strings.CLEAN }:dist`, `${ strings.CALL_NPM }:pack` ]);

  // run docs
  grunt.registerTask( strings.DOCS,    [ strings.ESLINT,    strings.JSDOC2MD ]);

  // run test
  grunt.registerTask( strings.TEST,    [ strings.CHKOUTDATED, strings.ESLINT, strings.CLEAN,
                                         strings.MKDIR,       `${ strings.COPY }:test`,
                                         `${ strings.NYCMOCHA }:${ strings.TESTCOVER }` ]);

  // run test_package: pack build/ into dist/, install the tgz into an empty
  // project and run the plugin there; run build first
  grunt.registerTask( strings.TESTPACKAGE, [ strings.DIST,
                                             `${ strings.CLEAN    }:${ strings.PACKAGE }`,
                                             `${ strings.CALL_NPM }:${ strings.CURRENT }`,
                                             `${ strings.NYCMOCHA }:${ strings.PACKAGE }` ]);
};
