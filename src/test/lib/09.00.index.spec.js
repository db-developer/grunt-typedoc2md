/**
 *  © 2024 - 2026, db-developer.
 */
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "09.00.index.spec.js - Testing module 'lib/index.js'", () => {
  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { await constants.env; });

  const idx     = require( "../../lib/index" );

  describe( "Testing exports of module 'index'", () => {
    it( "Function 'registerMultiTaskTypeDoc2MD' should exist", () => {
        expect( idx.registerMultiTaskTypeDoc2MD ).not.to.be( undefined  );
        expect( idx.registerMultiTaskTypeDoc2MD ).not.to.be( null       );
        expect( idx.registerMultiTaskTypeDoc2MD ).to.be.a(   "function" );
    });
  });
});
