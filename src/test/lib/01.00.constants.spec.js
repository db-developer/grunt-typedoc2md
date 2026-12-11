/**
 *  © 2026, slashlib.org.
 */
const expect    = require( "expect.js"   );

describe( "01.00.constants.spec.js - Testing module 'lib/constants.js'", () => {
  const constants = require( "../../lib/constants" );

  describe( "Testing exports of module 'constants'", () => {
    it( "Constant 'TASKNAME_TYPEDOC2MD' should exist", () => {
        expect( constants.TASKNAME_TYPEDOC2MD ).not.to.be( undefined );
        expect( constants.TASKNAME_TYPEDOC2MD ).not.to.be( null      );
        expect( constants.TASKNAME_TYPEDOC2MD ).to.be.a(   "string"  );
    });
    it( "Constant 'TASKDESCRIPTION_TYPEDOC2MD' should exist", () => {
        expect( constants.TASKDESCRIPTION_TYPEDOC2MD ).not.to.be( undefined );
        expect( constants.TASKDESCRIPTION_TYPEDOC2MD ).not.to.be( null      );
        expect( constants.TASKDESCRIPTION_TYPEDOC2MD ).to.be.a(   "string"  );
    });
  });
  describe( "Testing values of module 'constants'", () => {
    it( "Task name should be 'typedoc2md'", () => {
        expect( constants.TASKNAME_TYPEDOC2MD ).to.be( "typedoc2md" );
    });
    it( "Task description should be 'Convert typedoc to markdown' (#24)", () => {
        expect( constants.TASKDESCRIPTION_TYPEDOC2MD ).to.be( "Convert typedoc to markdown" );
    });
  });
});
