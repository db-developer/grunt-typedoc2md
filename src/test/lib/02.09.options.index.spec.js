/**
 *  © 2024 - 2026, db-developer.
 */
const expect = require( "expect.js" );
const constants = require( "./00.00.constants" );

describe( "02.09.options.index.spec.js - Testing module 'lib/options/index.js'", () => {
  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { await constants.env; });

  const options = require( "../../lib/options" );

  describe( "Testing exports of module 'options'", () => {
    it( "Function 'toArgs' should exist (#88)", () => {
        expect( options.toArgs ).not.to.be( undefined  );
        expect( options.toArgs ).not.to.be( null       );
        expect( options.toArgs ).to.be.a(   "function" );
    });
    it( "Only the function 'toArgs' should be exported (#88)", () => {
        expect( Object.keys( options )).to.eql([ "toArgs" ]);
    });
  });
});
