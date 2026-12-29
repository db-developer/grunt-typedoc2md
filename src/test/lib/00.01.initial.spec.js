/**
 *  © 2024 - 2026, db-developer.
 *
 *  Initial tests - to be run in advance to any other test.
 *
 */ // use nodes default assertions
const assert = require( "assert" );
const constants = require( "./00.00.constants" );

// Root hooks: the environment variable DRYRUN switches on a dry run (#77). It is removed for the
// whole test run, so that no test depends on the shell that runs it, and restored afterwards.
let dryrunenv;
before(() => {
  dryrunenv = process.env.DRYRUN;
  delete process.env.DRYRUN;
});
after(() => {
  if ( dryrunenv === undefined ) { delete process.env.DRYRUN;      }
  else                           { process.env.DRYRUN = dryrunenv; }
});

describe( "00.01.initial.spec.js", () => {
  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { await constants.env; });

  describe( "Testing for prerequisites.", () => {
    it( "Check for availability of assertion library 'expect.js'", () => {
        assert.doesNotThrow(() => {
           require( "expect.js" );
        }, undefined, "Missing assertion framework 'expect.js'" );
    });
    it( "The environment variable DRYRUN is not set while the tests run (#77)", () => {
        assert.strictEqual( process.env.DRYRUN, undefined );
    });
  });
});
