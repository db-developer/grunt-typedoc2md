/**
 *  src/test/package/90.01.package.spec.js: grunt-typedoc2md
 *
 *  Test of the packed plugin: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz into an empty project, src/test/tmp/package/current/.
 *  npm adds the latest versions of typedoc and typedoc-plugin-markdown, as
 *  for every user. This test runs the plugin there through Grunt, with the
 *  code examples of the README. It does not run with 'grunt test'.
 *
 *//*
 *  Issues:
 *  - #66 feat!: declare typedoc, typedoc-plugin-markdown and grunt as peer dependencies, open upwards
 *  - #74 ci: test the packed plugin with the current and the lowest peer dependencies (test_package)
 *  - #77 feat: switch on dryrun with the environment variable DRYRUN
 *  - #91 fix: the published package cannot load TypeDoc
 *  - #99 docs: explain how to get an overview of all modules
 *  - #100 fix: the task succeeds although typedoc reports errors
 *  - #113 fix: missing or invalid option config fails late, and not in a dry run
 *  - #114 feat!: reject invalid values of the options typedoc-plugin-markdown and dryrun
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
 *  The empty project with the installed plugin.
 *
 *  @type {string}
 */
const CWD         = path.resolve( __dirname, "../tmp/package/current" );

/**
 *  The files of the empty project: Gruntfile, typedoc options, sources.
 *
 *  @type {string}
 */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/**
 *  Runs a target of 'typedoc2md' in the empty project.
 *
 *  The environment variable DRYRUN of the test run is not passed on; the
 *  caller sets it with 'dryrun' (#77).
 *
 *  @param  {string} target   the target of typedoc2md
 *  @param  {string} [dryrun] the value of DRYRUN for the run; not set if omitted
 *  @param  {Object<string, string>} [extra] further environment variables of the run (#114)
 *  @returns {{status: number, output: string}} exit code and output
 */
function runTarget( target, dryrun, extra = { }) {
  const env = { ...process.env };
  delete env.DRYRUN;
  if ( dryrun !== undefined ) { env.DRYRUN = dryrun; }
  Object.assign( env, extra );
  const result = spawnSync( process.execPath, [ "run.js", `typedoc2md:${ target }` ], { cwd: CWD, env, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

describe( "90.01.package.spec.js - Testing the packed plugin", function () {
  this.timeout( 60000 );

  const plugin = path.join( CWD, "node_modules", name );
  const exists = ( file ) => fs.existsSync( path.join( CWD, file ));
  const read   = ( file ) => fs.readFileSync( path.join( CWD, file ), "utf8" );

  before( function () {
    fs.cpSync( TEMPLATEDIR, CWD, { recursive: true });
  });

  // every test starts with a folder docs/ that contains only a file of the
  // consumer, so any other file was written by the run of this test
  beforeEach( function () {
    fs.rmSync( path.join( CWD, "docs" ), { recursive: true, force: true });
    fs.mkdirSync( path.join( CWD, "docs" ));
    fs.writeFileSync( path.join( CWD, "docs", "own.md" ), "# own\n" );
  });

  it( "Plugin should be installed with 'tasks/tasks.js' and 'lib/index.js' (#74)", function () {
      expect( fs.existsSync( path.join( plugin, "tasks", "tasks.js" ))).to.be( true );
      expect( fs.existsSync( path.join( plugin, "lib",   "index.js" ))).to.be( true );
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
    it( `'${ dependency }' should resolve inside the empty project (#74)`, function () {
        const file = require.resolve( dependency, { paths: [ plugin ]});
        expect( file.startsWith( path.join( CWD, "node_modules", dependency ) + path.sep )).to.be( true );
    });
  }

  it( "Target 'always' of the README should write Markdown with a list of all modules (#91)", function () {
      const result = runTarget( "always" );
      expect( result.output ).not.to.contain( "missing dependency" );
      expect( result.status ).to.be( 0 );
      expect( read( "docs/api/README.md" )).to.contain( "[consumer](consumer/README.md)" );
      expect( read( "docs/api/README.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
      expect( exists( "docs/api/index.html" )).to.be( false );
  });
  it( "Target 'other' of the README should write HTML (#91)", function () {
      const result = runTarget( "other" );
      expect( result.status ).to.be( 0 );
      expect( exists( "docs/html/index.html" )).to.be( true  );
      expect( exists( "docs/html/README.md"  )).to.be( false );
  });
  it( "Target 'overview' should write the README of the project and the list of all modules to the start page (#99)", function () {
      const result = runTarget( "overview" );
      expect( result.status ).to.be( 0 );
      expect( read( "docs/overview/README.md" )).to.contain( "The README of the consumer." );
      expect( read( "docs/overview/README.md" )).to.contain( "[consumer](consumer/README.md)" );
      expect( read( "docs/overview/README.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
      expect( exists( "docs/overview/modules.md" )).to.be( false );
  });
  it( "Target 'separate' should write the list of all modules to 'modules.md' without a link on the start page (#99)", function () {
      const result = runTarget( "separate" );
      expect( result.status ).to.be( 0 );
      expect( read( "docs/separate/modules.md" )).to.contain( "[consumer](consumer/README.md)" );
      expect( read( "docs/separate/modules.md" )).to.contain( "[consumer/helper](consumer/helper/README.md)" );
      expect( read( "docs/separate/README.md"  )).to.contain( "The README of the consumer." );
      expect( read( "docs/separate/README.md"  )).not.to.contain( "modules.md" );
  });
  it( "Target 'dryrun' should log the typedoc options and write nothing (#91)", function () {
      const result = runTarget( "dryrun" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( "Will execute: typedoc with config" );
      expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
  });
  // the README examples of section "dry run": 'DRYRUN=true grunt typedoc2md',
  // the option that wins over DRYRUN, and 'DRYRUN= grunt typedoc2md' (#77)
  it( "Target 'always' with DRYRUN=true should log the typedoc options and write nothing (#77)", function () {
      const result = runTarget( "always", "true" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( "Will execute: typedoc with config" );
      expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
  });
  it( "Target 'nodryrun' of the README with DRYRUN=true should write Markdown (#77)", function () {
      const result = runTarget( "nodryrun", "true" );
      expect( result.status ).to.be( 0 );
      expect( exists( "docs/api/README.md" )).to.be( true );
  });
  it( "Target 'always' with DRYRUN=\"\" should write Markdown (#77)", function () {
      const result = runTarget( "always", "" );
      expect( result.status ).to.be( 0 );
      expect( exists( "docs/api/README.md" )).to.be( true );
  });
  it( "Target 'always' with an invalid DRYRUN should fail with the reason and write nothing (#77)", function () {
      const result = runTarget( "always", "yes" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got 'yes'" );
      expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
  });
  it( "Target 'unreadable' should fail with the reason and keep the folder docs/ (#92)", function () {
      const result = runTarget( "unreadable" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "error reading config './.config/typedoc/does-not-exist.json'" );
      expect( result.output ).not.to.contain( "Missing property 'out'" );
      expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
  });
  for ( const target of [ "noconfig", "unreadable" ]) {
    it( `Target '${ target }' should fail in a dry run, too (#113)`, function () {
        const result = runTarget( target, "true" );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( target === "noconfig" ? "Missing option 'config'" : "error reading config" );
        expect( result.output ).not.to.contain( "Will execute" );
    });
  }
  for ( const [ target, option ] of [[ "wrongdryrun", "dryrun" ], [ "wrongplugin", "typedoc-plugin-markdown" ]]) {
    it( `Target '${ target }' should fail because of the option '${ option }' and write nothing (#114)`, function () {
        const result = runTarget( target );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( `Invalid value for option '${ option }': expected true or false, got 'false'` );
        expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
    });
  }
  // the README example of a value from the environment
  for ( const [ markdown, file ] of [[ "false", "index.html" ], [ "true", "README.md" ]]) {
    it( `Target 'environment' of the README with MARKDOWN=${ markdown } should write '${ file }' (#114)`, function () {
        const result = runTarget( "environment", undefined, { MARKDOWN: markdown });
        expect( result.status ).to.be( 0 );
        expect( exists( `docs/api/${ file }` )).to.be( true );
    });
  }
  it( "Target 'broken' should fail with the error of typedoc and keep the folder docs/ (#100)", function () {
      const result = runTarget( "broken" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "TS2322" );
      expect( result.output ).to.contain( "executeTypeDoc2MD: typedoc reported errors." );
      expect( fs.readdirSync( path.join( CWD, "docs" ))).to.eql([ "own.md" ]);
  });
  it( "Target 'missing' should fail with the message of Grunt (#74)", function () {
      const result = runTarget( "missing" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Required config property \"typedoc2md.missing\" missing" );
  });
});
