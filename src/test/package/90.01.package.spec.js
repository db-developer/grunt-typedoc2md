/**
 *  src/test/package/90.01.package.spec.js: grunt-typedoc2md
 *
 *  Test of the packed plugin: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz twice into an empty project below
 *  src/test/tmp/package/: with the current ("current") and with the lowest
 *  supported ("lowest") versions of the peer dependencies grunt, typedoc and
 *  typedoc-plugin-markdown. This test runs the plugin there through Grunt,
 *  with the code examples of the README. It does not run with 'grunt test'.
 *
 *//*
 *  Issues:
 *  - #66 feat!: declare typedoc, typedoc-plugin-markdown and grunt as peer dependencies, open upwards
 *  - #74 ci: test the packed plugin with the current and the lowest peer dependencies (test_package)
 *  - #76 build: the npm package contains AGENTS.md and docs/
 *  - #77 feat: switch on dryrun with the environment variable DRYRUN
 *  - #91 fix: the published package cannot load TypeDoc
 *  - #99 docs: explain how to get an overview of all modules
 *  - #100 fix: the task succeeds although typedoc reports errors
 *  - #113 fix: missing or invalid option config fails late, and not in a dry run
 *  - #114 feat!: reject invalid values of the options typedoc-plugin-markdown and dryrun
 *  - #151 fix: a list of plugins in typedoc.json, package.json or tsconfig.json overrides the task
 *  - #154 fix: a typedoc option plugin that is a string is lost or not removed
 *  - #157 fix: ignore $schema in the JSON file of the option config and document the limits of the file
 *  - #159 fix: a dry run logs the list of plugins before typedoc-plugin-markdown is applied
 *  - #170 feat: support the typedoc options emit and outputs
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

const fs                         = require( "node:fs"            );
const path                       = require( "node:path"          );
const { spawnSync }              = require( "node:child_process" );
const expect                     = require( "expect.js"          );
const { name, peerDependencies } = require( "../../../package.json" );

/**
 *  The directory of the empty projects, one per stage.
 *
 *  @type {string}
 */
const PACKAGEDIR  = path.resolve( __dirname, "../tmp/package" );

/**
 *  The files of the empty project: Gruntfile, typedoc options, sources.
 *
 *  @type {string}
 */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/**
 *  Reads the version of a package below a node_modules directory. The
 *  package.json is read as a file: not every package exports it.
 *
 *  @param  {string} modules the node_modules directory
 *  @param  {string} peer    the name of the package
 *  @returns {string} the version of the package
 */
function versionOf( modules, peer ) {
  return JSON.parse( fs.readFileSync( path.join( modules, peer, "package.json" ), "utf8" )).version;
}

/**
 *  The expected version of a peer dependency per stage, as the task
 *  configuration call_npm installs it.
 *
 *  @type {Object<string, function(string): string>}
 */
const STAGES = {
  current: ( peer ) => versionOf( path.resolve( __dirname, "../../../node_modules" ), peer ),
  lowest:  ( peer ) => peerDependencies[ peer ].replace( /^>=/, "" )
};

/**
 *  Runs a target of 'typedoc2md' in an empty project.
 *
 *  The environment variable DRYRUN of the test run is not passed on; the
 *  caller sets it with 'dryrun' (#77).
 *
 *  @param  {string} cwd      the directory of the empty project
 *  @param  {string} target   the target of typedoc2md
 *  @param  {string} [dryrun] the value of DRYRUN for the run; not set if omitted
 *  @param  {Object<string, string>} [extra] further environment variables of the run (#114)
 *  @returns {{status: number, output: string}} exit code and output
 */
function runTarget( cwd, target, dryrun, extra = { }) {
  const env = { ...process.env };
  delete env.DRYRUN;
  if ( dryrun !== undefined ) { env.DRYRUN = dryrun; }
  Object.assign( env, extra );
  const result = spawnSync( process.execPath, [ "run.js", `typedoc2md:${ target }` ], { cwd, env, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

for ( const [ stage, expected ] of Object.entries( STAGES )) {
  describe( `90.01.package.spec.js - Testing the packed plugin with the ${ stage } versions`, function () {
    this.timeout( 60000 );

    const cwd    = path.join( PACKAGEDIR, stage );
    const plugin = path.join( cwd, "node_modules", name );
    const exists = ( file ) => fs.existsSync( path.join( cwd, file ));
    const read   = ( file ) => fs.readFileSync( path.join( cwd, file ), "utf8" );

    before( function () {
      fs.cpSync( TEMPLATEDIR, cwd, { recursive: true });
    });

    // every test starts with a folder docs/ that contains only a file of the
    // consumer, so any other file was written by the run of this test
    beforeEach( function () {
      fs.rmSync( path.join( cwd, "docs" ), { recursive: true, force: true });
      fs.mkdirSync( path.join( cwd, "docs" ));
      fs.writeFileSync( path.join( cwd, "docs", "own.md" ), "# own\n" );
    });

    it( "Plugin should be installed with 'tasks/tasks.js' and 'lib/index.js' (#74)", function () {
        expect( fs.existsSync( path.join( plugin, "tasks", "tasks.js" ))).to.be( true );
        expect( fs.existsSync( path.join( plugin, "lib",   "index.js" ))).to.be( true );
    });

    it( "Plugin should contain only the files of the package (#76)", function () {
        const entries = fs.readdirSync( plugin ).filter(( entry ) => entry !== "node_modules" );
        expect( entries.sort()).to.eql([ "AI.md", "CHANGELOG.md", "LICENSE", "README.md",
                                         "lib", "package.json", "tasks" ]);
    });

    it( "'package.json' should name 'grunt', 'typedoc' and 'typedoc-plugin-markdown' as peer dependencies only (#66)", function () {
        const pkgjson = JSON.parse( fs.readFileSync( path.join( plugin, "package.json" ), "utf8" ));
        expect( pkgjson.peerDependencies ).to.eql({ "grunt":                   ">=1.3.0",
                                                    "typedoc":                 ">=0.27.0",
                                                    "typedoc-plugin-markdown": ">=4.3.0" });
        expect( pkgjson.dependencies     ).to.be( undefined );
        expect( pkgjson.devDependencies  ).to.be( undefined );
    });

    for ( const dependency of Object.keys( peerDependencies )) {
      it( `'${ dependency }' should resolve inside the empty project, in version ${ expected( dependency ) } (#74)`, function () {
          const file = require.resolve( dependency, { paths: [ plugin ]});
          expect( file.startsWith( path.join( cwd, "node_modules", dependency ) + path.sep )).to.be( true );
          expect( versionOf( path.join( cwd, "node_modules" ), dependency )).to.be( expected( dependency ));
      });
    }

    it( "Target 'always' of the README should write Markdown with a list of all modules (#91)", function () {
        const result = runTarget( cwd, "always" );
        expect( result.output ).not.to.contain( "missing dependency" );
        expect( result.status ).to.be( 0 );
        expect( read( "docs/api/README.md" )).to.contain( "[consumer](consumer/README.md)" );
        expect( read( "docs/api/README.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
        expect( exists( "docs/api/index.html" )).to.be( false );
    });
    it( "Target 'other' of the README should write HTML (#91)", function () {
        const result = runTarget( cwd, "other" );
        expect( result.status ).to.be( 0 );
        expect( exists( "docs/html/index.html" )).to.be( true  );
        expect( exists( "docs/html/README.md"  )).to.be( false );
    });
    it( "Target 'overview' should write the README of the project and the list of all modules to the start page (#99)", function () {
        const result = runTarget( cwd, "overview" );
        expect( result.status ).to.be( 0 );
        expect( read( "docs/overview/README.md" )).to.contain( "The README of the consumer." );
        expect( read( "docs/overview/README.md" )).to.contain( "[consumer](consumer/README.md)" );
        expect( read( "docs/overview/README.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
        expect( exists( "docs/overview/modules.md" )).to.be( false );
    });
    it( "Target 'separate' should write the list of all modules to 'modules.md' without a link on the start page (#99)", function () {
        const result = runTarget( cwd, "separate" );
        expect( result.status ).to.be( 0 );
        expect( read( "docs/separate/modules.md" )).to.contain( "[consumer](consumer/README.md)" );
        expect( read( "docs/separate/modules.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
        expect( read( "docs/separate/README.md"  )).to.contain( "The README of the consumer." );
        expect( read( "docs/separate/README.md"  )).not.to.contain( "modules.md" );
    });
    it( "Target 'outputs' should write Markdown and HTML (#170)", function () {
        const result = runTarget( cwd, "outputs" );
        expect( result.status ).to.be( 0 );
        expect( exists( "docs/api/README.md"   )).to.be( true );
        expect( exists( "docs/html/index.html" )).to.be( true );
        expect( exists( "docs/own.md"          )).to.be( true );
    });
    it( "Target 'emit' should succeed and keep the folder 'out' (#170)", function () {
        const result = runTarget( cwd, "emit" );
        expect( result.status ).to.be( 0 );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    it( "Target 'dryrun' should log the typedoc options and write nothing (#91)", function () {
        const result = runTarget( cwd, "dryrun" );
        expect( result.status ).to.be( 0 );
        expect( result.output ).to.contain( "Will execute: typedoc with config" );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    for ( const [ target, shown ] of [[ "always", true ], [ "other", false ]]) {
      it( `Target '${ target }' of the README should ${ shown ? "" : "not " }show the markdown plugin in a dry run (#159)`, function () {
          const result = runTarget( cwd, target, "true" );
          expect( result.status ).to.be( 0 );
          expect( result.output ).to.contain( "Will execute: typedoc with config" );
          expect( result.output.includes( "\"plugin\":[\"typedoc-plugin-markdown\"]" )).to.be( shown );
      });
    }
    // the README examples of section "dry run": 'DRYRUN=true grunt typedoc2md',
    // the option that wins over DRYRUN, and 'DRYRUN= grunt typedoc2md' (#77)
    it( "Target 'always' with DRYRUN=true should log the typedoc options and write nothing (#77)", function () {
        const result = runTarget( cwd, "always", "true" );
        expect( result.status ).to.be( 0 );
        expect( result.output ).to.contain( "Will execute: typedoc with config" );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    it( "Target 'nodryrun' of the README with DRYRUN=true should write Markdown (#77)", function () {
        const result = runTarget( cwd, "nodryrun", "true" );
        expect( result.status ).to.be( 0 );
        expect( exists( "docs/api/README.md" )).to.be( true );
    });
    it( "Target 'always' with DRYRUN=\"\" should write Markdown (#77)", function () {
        const result = runTarget( cwd, "always", "" );
        expect( result.status ).to.be( 0 );
        expect( exists( "docs/api/README.md" )).to.be( true );
    });
    it( "Target 'always' with an invalid DRYRUN should fail with the reason and write nothing (#77)", function () {
        const result = runTarget( cwd, "always", "yes" );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got 'yes'" );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    it( "Target 'unreadable' should fail with the reason and keep the folder docs/ (#92)", function () {
        const result = runTarget( cwd, "unreadable" );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( "error reading config './.config/typedoc/does-not-exist.json'" );
        expect( result.output ).not.to.contain( "Missing property 'out'" );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    for ( const target of [ "noconfig", "unreadable" ]) {
      it( `Target '${ target }' should fail in a dry run, too (#113)`, function () {
          const result = runTarget( cwd, target, "true" );
          expect( result.status ).not.to.be( 0 );
          expect( result.output ).to.contain( target === "noconfig" ? "Missing option 'config'" : "error reading config" );
          expect( result.output ).not.to.contain( "Will execute" );
      });
    }
    for ( const [ target, option ] of [[ "wrongdryrun", "dryrun" ], [ "wrongplugin", "typedoc-plugin-markdown" ]]) {
      it( `Target '${ target }' should fail because of the option '${ option }' and write nothing (#114)`, function () {
          const result = runTarget( cwd, target );
          expect( result.status ).not.to.be( 0 );
          expect( result.output ).to.contain( `Invalid value for option '${ option }': expected true or false, got 'false'` );
          expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
      });
    }
    // the README example of a value from the environment
    for ( const [ markdown, file ] of [[ "false", "index.html" ], [ "true", "README.md" ]]) {
      it( `Target 'environment' of the README with MARKDOWN=${ markdown } should write '${ file }' (#114)`, function () {
          const result = runTarget( cwd, "environment", undefined, { MARKDOWN: markdown });
          expect( result.status ).to.be( 0 );
          expect( exists( `docs/api/${ file }` )).to.be( true );
      });
    }
    it( "Target 'broken' should fail with the error of typedoc and keep the folder docs/ (#100)", function () {
        const result = runTarget( cwd, "broken" );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( "TS2322" );
        expect( result.output ).to.contain( "executeTypeDoc2MD: typedoc reported errors." );
        expect( fs.readdirSync( path.join( cwd, "docs" ))).to.eql([ "own.md" ]);
    });
    it( "Target 'missing' should fail with the message of Grunt (#74)", function () {
        const result = runTarget( cwd, "missing" );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( "Required config property \"typedoc2md.missing\" missing" );
    });

    // typedoc reads 'typedoc.json', 'package.json' and 'tsconfig.json' of a
    // project on its own. A list 'plugin' there counts if the file named by
    // 'config' has none; the option 'typedoc-plugin-markdown' decides about
    // the format in both cases. Every test starts with a fresh copy.
    describe( "in a project with configuration files of typedoc (#151)", function () {
      const FILES    = "optionfiles";
      const MARKDOWN = "typedoc-plugin-markdown";
      const OTHER    = { plugin: "./other.mjs", loaded: "The other plugin is loaded." };
      const OWN      = { plugin: "./own.mjs",   loaded: "The own plugin is loaded."   };
      const dir      = path.join( cwd, FILES );
      const readJSON = ( file ) => JSON.parse( fs.readFileSync( path.join( dir, file ), "utf8" ));
      const written  = ( file ) => fs.existsSync( path.join( dir, "docs", file ));

      /**
       *  Adds typedoc options to a configuration file of the project; its
       *  other content is kept.
       *
       *  @param  {string} file    the name of the file; it is created if it does not exist
       *  @param  {Object} options the typedoc options
       */
      function addOptions( file, options ) {
        const content = fs.existsSync( path.join( dir, file )) ? readJSON( file ) : { };
        const added   = [ "package.json", "tsconfig.json" ].includes( file ) ? { typedocOptions: options } : options;
        fs.writeFileSync( path.join( dir, file ), JSON.stringify({ ...content, ...added }, null, 2 ));
      }

      /** Expects a successful run that has written Markdown, not HTML. */
      function expectMarkdown( result ) {
        expect( result.status ).to.be( 0 );
        expect( written( "README.md"  )).to.be( true  );
        expect( written( "index.html" )).to.be( false );
      }

      /** Expects a successful run that has written HTML, not Markdown. */
      function expectHTML( result ) {
        expect( result.status ).to.be( 0 );
        expect( written( "index.html" )).to.be( true  );
        expect( written( "README.md"  )).to.be( false );
      }

      beforeEach( function () {
        fs.rmSync( dir, { recursive: true, force: true });
        fs.cpSync( path.join( TEMPLATEDIR, FILES ), dir, { recursive: true });
      });

      for ( const file of [ "typedoc.json", "package.json", "tsconfig.json" ]) {
        it( `Target 'separate' should write Markdown and load the plugin that only '${ file }' lists (#151)`, function () {
            addOptions( file, { plugin: [ OTHER.plugin ]});
            const result = runTarget( dir, "separate" );
            expectMarkdown( result );
            expect( result.output ).to.contain( OTHER.loaded );
        });
        it( `Target 'separatehtml' should write HTML and load only the other plugin that '${ file }' lists (#151)`, function () {
            addOptions( file, { plugin: [ OTHER.plugin, MARKDOWN ]});
            const result = runTarget( dir, "separatehtml" );
            expectHTML( result );
            expect( result.output ).to.contain( OTHER.loaded );
        });
      }
      it( "Target 'separate' should write Markdown and load the plugins of its 'config' file, not those of 'typedoc.json' (#151)", function () {
          addOptions( "separate.json", { plugin: [ OWN.plugin   ]});
          addOptions( "typedoc.json",  { plugin: [ OTHER.plugin ]});
          const result = runTarget( dir, "separate" );
          expectMarkdown( result );
          expect( result.output ).to.contain( OWN.loaded );
          expect( result.output ).not.to.contain( OTHER.loaded );
      });
      it( "Target 'separatehtml' should write HTML and load the plugins of its 'config' file, not those of 'typedoc.json' (#151)", function () {
          addOptions( "separate.json", { plugin: [ OWN.plugin, MARKDOWN   ]});
          addOptions( "typedoc.json",  { plugin: [ OTHER.plugin, MARKDOWN ]});
          const result = runTarget( dir, "separatehtml" );
          expectHTML( result );
          expect( result.output ).to.contain( OWN.loaded );
          expect( result.output ).not.to.contain( OTHER.loaded );
      });
      it( "Target 'separate' should write Markdown, if 'typedoc.json' lists both plugins and sets an option of the other one (#151)", function () {
          addOptions( "typedoc.json", { plugin: [ OTHER.plugin, MARKDOWN ], otherOption: "any" });
          expectMarkdown( runTarget( dir, "separate" ));
      });
      it( "Target 'separatehtml' should write HTML, if 'typedoc.json' lists the other plugin and sets an option of it (#151)", function () {
          addOptions( "typedoc.json", { plugin: [ OTHER.plugin ], otherOption: "any" });
          expectHTML( runTarget( dir, "separatehtml" ));
      });
      it( "Target 'separatehtml' should fail, if 'typedoc.json' sets an option of the markdown plugin (#151)", function () {
          addOptions( "typedoc.json", { plugin: [ MARKDOWN ], mergeReadme: true });
          const result = runTarget( dir, "separatehtml" );
          expect( result.status ).not.to.be( 0 );
          expect( result.output ).to.match( /mergeReadme/ );
          expect( written( "" )).to.be( false );
      });
      it( "Target 'separate' should fail, if its 'config' file has a list and 'typedoc.json' sets an option of another plugin (#151)", function () {
          addOptions( "separate.json", { plugin: [ OWN.plugin   ]});
          addOptions( "typedoc.json",  { plugin: [ OTHER.plugin ], otherOption: "any" });
          const result = runTarget( dir, "separate" );
          expect( result.status ).not.to.be( 0 );
          expect( result.output ).to.contain( OWN.loaded );
          expect( result.output ).not.to.contain( OTHER.loaded );
          expect( result.output ).to.match( /otherOption/ );
          expect( written( "" )).to.be( false );
      });
      it( "Target 'root' should write Markdown and load the other plugin of its 'typedoc.json' (#151)", function () {
          addOptions( "typedoc.json", { ...readJSON( "separate.json" ), plugin: [ OTHER.plugin ]});
          const result = runTarget( dir, "root" );
          expectMarkdown( result );
          expect( result.output ).to.contain( OTHER.loaded );
      });
      it( "Target 'roothtml' should write HTML and load only the other plugin of its 'typedoc.json' (#151)", function () {
          addOptions( "typedoc.json", { ...readJSON( "separate.json" ), plugin: [ OTHER.plugin, MARKDOWN ]});
          const result = runTarget( dir, "roothtml" );
          expectHTML( result );
          expect( result.output ).to.contain( OTHER.loaded );
      });
      for ( const file of [ "separate.json", "typedoc.json" ]) {
        it( `Target 'separate' should write Markdown and load the other plugin, if 'plugin' in '${ file }' is a string (#154)`, function () {
            addOptions( file, { plugin: OTHER.plugin });
            const result = runTarget( dir, "separate" );
            expectMarkdown( result );
            expect( result.output ).to.contain( OTHER.loaded );
        });
        it( `Target 'separatehtml' should write HTML, if 'plugin' in '${ file }' is the markdown plugin as a string (#154)`, function () {
            addOptions( file, { plugin: MARKDOWN });
            expectHTML( runTarget( dir, "separatehtml" ));
        });
      }
      it( "Target 'separate' should write Markdown, if its 'config' file contains '$schema' (#157)", function () {
          addOptions( "separate.json", { $schema: "https://typedoc.org/schema.json" });
          expectMarkdown( runTarget( dir, "separate" ));
      });
      it( "Target 'separate' should use the compiler options of 'tsconfig.json' (#151)", function () {
          const result = runTarget( dir, "separate" );
          expect( result.output ).not.to.contain( "TS2307" );
          expectMarkdown( result );
      });
      it( "Target 'packages' should write Markdown for every package and load the other plugin of 'typedoc.json' (#151)", function () {
          addOptions( "typedoc.json", { plugin: [ OTHER.plugin ]});
          const result = runTarget( dir, "packages" );
          expectMarkdown( result );
          expect( written( "a/README.md" )).to.be( true );
          expect( written( "b/README.md" )).to.be( true );
          expect( result.output ).to.contain( OTHER.loaded );
      });
      it( "Target 'packageshtml' should write HTML for every package, if 'typedoc.json' lists the markdown plugin (#151)", function () {
          addOptions( "typedoc.json", { plugin: [ MARKDOWN ]});
          expectHTML( runTarget( dir, "packageshtml" ));
          expect( written( "modules/a.html" )).to.be( true );
          expect( written( "modules/b.html" )).to.be( true );
      });
    });
  });
}
