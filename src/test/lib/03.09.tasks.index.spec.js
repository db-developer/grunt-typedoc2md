/**
 *  © 2024 - 2026, db-developer.
 */
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "03.09.tasks.index.spec.js - Testing module 'lib/tasks/index.js'", () => {
  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { await constants.env; });

  const tasks   = require( "../../lib/tasks" );

  describe( "Testing exports of module 'tasks'", () => {
    it( "Function 'registerMultiTaskTypeDoc2MD' should exist", () => {
        expect( tasks.registerMultiTaskTypeDoc2MD ).not.to.be( undefined  );
        expect( tasks.registerMultiTaskTypeDoc2MD ).not.to.be( null       );
        expect( tasks.registerMultiTaskTypeDoc2MD ).to.be.a(   "function" );
    });
    it( "Function 'runTaskTypeDoc2MD' should exist", () => {
        expect( tasks.runTaskTypeDoc2MD           ).not.to.be( undefined  );
        expect( tasks.runTaskTypeDoc2MD           ).not.to.be( null       );
        expect( tasks.runTaskTypeDoc2MD           ).to.be.a(   "function" );
    });
  });
});
