/**
 *  © 2024 - 2026, db-developer.
 */
const util      = require( "node:util"   );
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "02.00.options.typedoc2md.spec.js - Testing module 'lib/options/typedoc2md.js'", () => {
  let env;

  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { env = await constants.env; });

  const typedoc2md = require( "../../lib/options/typedoc2md" );

  const MSG_CONFIG = "Invalid value for option 'config': expected a non-empty string, got";
  const MSG_NOCONF = "Missing option 'config': expected the path of a JSON file with typedoc options.";
  const MSG_BOOL   = ( option ) => `Invalid value for option '${ option }': expected true or false, got`;
  const MSG_ENV    = "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got";

  // values that the options 'dryrun' and 'typedoc-plugin-markdown' reject (#114)
  const INVALID_BOOLEAN = [ "true", "false", "", 0, 1, NaN, { }, [ ], [ true ], new Boolean( true ), () => true ];

  // runs 'fn' with the environment variable DRYRUN set to 'value' ('undefined': not set) (#77)
  function withDryrunEnv( value, fn ) {
    const original = process.env.DRYRUN;
    if ( value === undefined ) { delete process.env.DRYRUN;  }
    else                       { process.env.DRYRUN = value; }
    try     { return fn(); }
    finally {
      if ( original === undefined ) { delete process.env.DRYRUN;     }
      else                          { process.env.DRYRUN = original; }
    }
  }

  // expects 'fn' to throw a TypeError with message 'errmsg'
  function expectTypeError( fn, errmsg ) {
    expect( fn ).to.throwException(( error ) => {
      expect( error ).to.be.a( TypeError );
      expect( error.message ).to.be( errmsg );
    });
  }

  describe( "Testing exports of module 'options/typedoc2md'", () => {
    it( "Function 'checkBoolean' should exist (#145)", () => {
        expect( typedoc2md.checkBoolean   ).not.to.be( undefined  );
        expect( typedoc2md.checkBoolean   ).not.to.be( null       );
        expect( typedoc2md.checkBoolean   ).to.be.a(   "function" );
    });
    it( "Function 'getConfig' should exist (#113)", () => {
        expect( typedoc2md.getConfig      ).not.to.be( undefined  );
        expect( typedoc2md.getConfig      ).not.to.be( null       );
        expect( typedoc2md.getConfig      ).to.be.a(   "function" );
    });
    it( "Function 'getDryrun' should exist (#77)", () => {
        expect( typedoc2md.getDryrun      ).not.to.be( undefined  );
        expect( typedoc2md.getDryrun      ).not.to.be( null       );
        expect( typedoc2md.getDryrun      ).to.be.a(   "function" );
    });
    it( "Function 'getMarkdown' should exist (#114)", () => {
        expect( typedoc2md.getMarkdown    ).not.to.be( undefined  );
        expect( typedoc2md.getMarkdown    ).not.to.be( null       );
        expect( typedoc2md.getMarkdown    ).to.be.a(   "function" );
    });
    it( "Function 'getOptions' should exist", () => {
        expect( typedoc2md.getOptions     ).not.to.be( undefined  );
        expect( typedoc2md.getOptions     ).not.to.be( null       );
        expect( typedoc2md.getOptions     ).to.be.a(   "function" );
    });
    it( "Function 'getTaskOptions' should exist", () => {
        expect( typedoc2md.getTaskOptions ).not.to.be( undefined  );
        expect( typedoc2md.getTaskOptions ).not.to.be( null       );
        expect( typedoc2md.getTaskOptions ).to.be.a(   "function" );
    });
    it( "Function 'toArgs' should exist", () => {
        expect( typedoc2md.toArgs         ).not.to.be( undefined  );
        expect( typedoc2md.toArgs         ).not.to.be( null       );
        expect( typedoc2md.toArgs         ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'getOptions' of module 'options/typedoc2md'", () => {
    it( "should be callable without parameters", () => {
        expect(() => { typedoc2md.getOptions(); }).not.to.throwException();
    });
    describe( "should return an object literal {object}", () => {
      const value = typedoc2md.getOptions();
      it( "with properties 'config', 'dryrun' and 'typedoc-plugin-markdown'", () => {
          expect( value ).to.be.an( "object" );
          expect( value.config                      ).not.to.be( undefined );
          expect( value.config                      ).not.to.be( null      );
          expect( value.config                      ).to.be.a(   "boolean" );
          expect( value.config === false            ).to.be.ok();
          expect( value.dryrun                      ).not.to.be( undefined );
          expect( value.dryrun                      ).not.to.be( null      );
          expect( value.dryrun                      ).to.be.a(   "boolean" );
          expect( value.dryrun === false            ).to.be.ok();
          expect( value[ "typedoc-plugin-markdown" ]).not.to.be( undefined );
          expect( value[ "typedoc-plugin-markdown" ]).not.to.be( null      );
          expect( value[ "typedoc-plugin-markdown" ]).to.be.a(   "boolean" );
          expect( value[ "typedoc-plugin-markdown" ]).to.be.ok();
      });
    });
  });
  describe( "Testing function 'checkBoolean' of module 'options/typedoc2md' (#145)", () => {
    [ undefined, null ].forEach(( value ) => {
      it( `should return undefined for ${ value }, because the option is not set`, () => {
          expect( typedoc2md.checkBoolean( "any", value )).to.be( undefined );
      });
    });
    [ true, false ].forEach(( value ) => {
      it( `should return ${ value } unchanged`, () => {
          expect( typedoc2md.checkBoolean( "any", value )).to.be( value );
      });
    });
    INVALID_BOOLEAN.forEach(( value ) => {
      it( `should throw a TypeError for ${ util.inspect( value )}`, () => {
          expectTypeError(() => { typedoc2md.checkBoolean( "any", value ); }, `${ MSG_BOOL( "any" )} ${ util.inspect( value )}` );
      });
    });
    [ undefined, null ].forEach(( option ) => {
      it( `should name the option in the message as it is, if parameter 'option' is ${ option }`, () => {
          expectTypeError(() => { typedoc2md.checkBoolean( option, 1 ); }, `${ MSG_BOOL( option )} 1` );
      });
    });
  });
  describe( "Testing function 'getDryrun' of module 'options/typedoc2md' (#77)", () => {
    // option values that count as not set
    const UNSET_OPTION   = [ undefined, null ];
    // values of DRYRUN that count as not set, and invalid values of DRYRUN
    const UNSET_ENV      = [ undefined, "" ];
    const INVALID_ENV    = [ "1", "0", "yes", "no", "TRUE", "False", " true", "toString" ];

    [ ...UNSET_ENV, "true", "false", ...INVALID_ENV ].forEach(( envvalue ) => {
      [ true, false ].forEach(( value ) => {
        it( `should return ${ value } for option ${ value } and DRYRUN ${ util.inspect( envvalue )}`, () => {
            expect( withDryrunEnv( envvalue, () => typedoc2md.getDryrun( value ))).to.be( value );
        });
      });
    });
    UNSET_OPTION.forEach(( value ) => {
      UNSET_ENV.forEach(( envvalue ) => {
        it( `should return the default false for option ${ util.inspect( value )} and DRYRUN ${ util.inspect( envvalue )}`, () => {
            expect( withDryrunEnv( envvalue, () => typedoc2md.getDryrun( value ))).to.be( false );
        });
      });
      it( `should return true for option ${ util.inspect( value )} and DRYRUN "true"`, () => {
          expect( withDryrunEnv( "true",  () => typedoc2md.getDryrun( value ))).to.be( true  );
      });
      it( `should return false for option ${ util.inspect( value )} and DRYRUN "false"`, () => {
          expect( withDryrunEnv( "false", () => typedoc2md.getDryrun( value ))).to.be( false );
      });
      INVALID_ENV.forEach(( envvalue ) => {
        it( `should throw for option ${ util.inspect( value )} and DRYRUN ${ util.inspect( envvalue )}`, () => {
            expectTypeError(() => { withDryrunEnv( envvalue, () => typedoc2md.getDryrun( value )); },
                            `${ MSG_ENV } ${ util.inspect( envvalue )}` );
        });
      });
    });
    INVALID_BOOLEAN.forEach(( value ) => {
      [ undefined, "true", "false", "yes" ].forEach(( envvalue ) => {
        it( `should throw for the invalid option ${ util.inspect( value )} and DRYRUN ${ util.inspect( envvalue )} (#114)`, () => {
            expectTypeError(() => { withDryrunEnv( envvalue, () => typedoc2md.getDryrun( value )); },
                            `${ MSG_BOOL( "dryrun" )} ${ util.inspect( value )}` );
        });
      });
    });
    it( "should be callable without parameter and return the default false without DRYRUN", () => {
        expect( withDryrunEnv( undefined, () => typedoc2md.getDryrun())).to.be( false );
    });
  });
  describe( "Testing function 'getMarkdown' of module 'options/typedoc2md' (#114)", () => {
    [ true, false ].forEach(( value ) => {
      it( `should return ${ value } unchanged`, () => {
          expect( typedoc2md.getMarkdown( value )).to.be( value );
      });
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should return the default true for ${ value }`, () => {
          expect( typedoc2md.getMarkdown( value )).to.be( true );
      });
    });
    INVALID_BOOLEAN.forEach(( value ) => {
      it( `should throw a TypeError for ${ util.inspect( value )}`, () => {
          expectTypeError(() => { typedoc2md.getMarkdown( value ); },
                          `${ MSG_BOOL( "typedoc-plugin-markdown" )} ${ util.inspect( value )}` );
      });
    });
  });
  describe( "Testing 'getTaskOptions' and 'toArgs' with invalid values of 'dryrun' and 'typedoc-plugin-markdown' (#114)", () => {
    // task stub: provides only 'options()'
    const taskstub = ( values ) => ({ options: () => values });

    [ "dryrun", "typedoc-plugin-markdown" ].forEach(( option ) => {
      INVALID_BOOLEAN.forEach(( value ) => {
        const options = { config: "any.json", [ option ]: value };
        const errmsg  = `${ MSG_BOOL( option )} ${ util.inspect( value )}`;

        it( `'getTaskOptions' should throw for '${ option }' ${ util.inspect( value )}`, () => {
            expectTypeError(() => { typedoc2md.getTaskOptions( taskstub( options )); }, errmsg );
        });
        [ { text: "the options of the task", args: [ taskstub( options ) ] },
          { text: "parameter 'options'",     args: [ taskstub({ }), options ] }
        ].forEach(({ text, args }) => {
          it( `'toArgs' should reject '${ option }' ${ util.inspect( value )} in ${ text }`, ( done ) => {
              typedoc2md.toArgs( env.grunt, ...args )
                .then((       ) => { done( new Error( "Should be rejected!" )); },
                      ( error ) => {
                        expect( error ).to.be.a( TypeError );
                        expect( error.message ).to.be( errmsg );
                        done();
                 })
                .catch(( error ) => { done( error ); });
          });
        });
      });
    });
  });
  describe( "Testing function 'getConfig' of module 'options/typedoc2md' (#113)", () => {
    it( "should return a path unchanged", () => {
        expect( typedoc2md.getConfig( "./any.json" )).to.be( "./any.json" );
    });
    [ undefined, null, false ].forEach(( value ) => {
      it( `should throw for ${ value }, because the option is missing`, () => {
          expect(() => { typedoc2md.getConfig( value ); }).to.throwException(( error ) => {
            expect( error ).to.be.an( Error );
            expect( error ).not.to.be.a( TypeError );
            expect( error.message ).to.be( MSG_NOCONF );
          });
      });
    });
    [ true, "", 0, 1, NaN, { }, [ ], [ "any.json" ]].forEach(( value ) => {
      it( `should throw a TypeError for ${ util.inspect( value )}`, () => {
          expectTypeError(() => { typedoc2md.getConfig( value ); }, `${ MSG_CONFIG } ${ util.inspect( value )}` );
      });
    });
  });
  describe( "Testing function 'toArgs' with 'config' and 'typedoc-plugin-markdown' (#113)", () => {
    // task stub: provides only 'options()'
    const taskstub = ( values ) => ({ options: () => values });
    [ { options: { },               type: Error,     errmsg: MSG_NOCONF },
      { options: { config: null  }, type: Error,     errmsg: MSG_NOCONF },
      { options: { config: false }, type: Error,     errmsg: MSG_NOCONF },
      { options: { config: true  }, type: TypeError, errmsg: `${ MSG_CONFIG } true` },
      { options: { config: ""    }, type: TypeError, errmsg: `${ MSG_CONFIG } ''`   }
    ].forEach(({ options, type, errmsg }) => {
      [ false, true ].forEach(( dryrun ) => {
        it( `should reject ${ util.inspect( options )} with dryrun ${ dryrun }`, ( done ) => {
            typedoc2md.toArgs( env.grunt, taskstub({ ...options, dryrun }))
              .then((       ) => { done( new Error( "Should be rejected!" )); },
                    ( error ) => {
                      expect( error ).to.be.a( type );
                      expect( error.message ).to.be( errmsg );
                      done();
               })
              .catch(( error ) => { done( error ); });
        });
      });
    });
    [ { value: undefined, expected: true  },
      { value: null,      expected: true  },
      { value: true,      expected: true  },
      { value: false,     expected: false }
    ].forEach(({ value, expected }) => {
      it( `should resolve 'typedoc-plugin-markdown' ${ value } to ${ expected }`, ( done ) => {
          typedoc2md.toArgs( env.grunt, taskstub({ config: "any.json", "typedoc-plugin-markdown": value }))
            .then(( result ) => {
              expect( result[ "typedoc-plugin-markdown" ]).to.be( expected );
              expect( result.config ).to.be( "any.json" );
              done();
             })
            .catch(( error ) => { done( error ); });
      });
    });
  });
  describe( "Testing 'getTaskOptions' and 'toArgs' with option 'dryrun' and DRYRUN (#77)", () => {
    // task stub: provides only 'options()'
    const taskstub = ( values ) => ({ options: () => values });

    // expects 'promise' to reject with a TypeError with message 'errmsg'
    function expectRejected( promise, errmsg, done ) {
      promise.then((       ) => { done( new Error( "Should be rejected!" )); },
                   ( error ) => {
                     expect( error ).to.be.a( TypeError );
                     expect( error.message ).to.be( errmsg );
                     done();
              })
             .catch(( error ) => { done( error ); });
    }

    [ { options: { config: "any.json"                },   expected: true  },
      { options: { config: "any.json", dryrun: null  },   expected: true  },
      { options: { config: "any.json", dryrun: false },   expected: false }
    ].forEach(({ options, expected }) => {
      it( `'getTaskOptions' should return dryrun ${ expected } for ${ util.inspect( options )} and DRYRUN "true"`, () => {
          const value = withDryrunEnv( "true", () => typedoc2md.getTaskOptions( taskstub( options )));
          expect( value.dryrun ).to.be( expected );
      });
      it( `'toArgs' should resolve with dryrun ${ expected } for parameter 'options' ${ util.inspect( options )} and DRYRUN "true"`, ( done ) => {
          withDryrunEnv( "true", () => typedoc2md.toArgs( env.grunt, env.task, options ))
            .then(( value ) => {
              expect( value.dryrun ).to.be( expected );
              done();
             })
            .catch(( error ) => { done( error ); });
      });
    });
    it( "'getTaskOptions' should not change the options of the task", () => {
        const options = { config: "any.json", dryrun: null };
        withDryrunEnv( "true", () => typedoc2md.getTaskOptions( taskstub( options )));
        expect( options ).to.eql({ config: "any.json", dryrun: null });
    });
    it( "'toArgs' should reject an invalid DRYRUN", ( done ) => {
        expectRejected( withDryrunEnv( "yes", () => typedoc2md.toArgs( env.grunt, taskstub({ config: "any.json" }))), `${ MSG_ENV } 'yes'`, done );
    });
    it( "'toArgs' should reject an invalid DRYRUN with parameter 'options'", ( done ) => {
        expectRejected( withDryrunEnv( "yes", () => typedoc2md.toArgs( env.grunt, env.task, { config: "any.json" })), `${ MSG_ENV } 'yes'`, done );
    });
  });
  describe( "Testing function 'getTaskOptions' of module 'options/typedoc2md'", () => {
    it( "should not be callable without parameters", () => {
        const errmsg = "Cannot read properties of undefined (reading 'options')";
        expect(() => { typedoc2md.getTaskOptions(); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( errmsg );
        });
    });
    it( "should be callable with parameter 'task' {grunt.task}", () => {
        expect(() => { typedoc2md.getTaskOptions( env.task ); }).not.to.throwException();
    });
    describe( "should return a value which", () => {
      let value;

      before(() => { value = typedoc2md.getTaskOptions( env.task ); });
      // console.log( env.task.data );
      // console.log( value );
      it( "should be of type object", () => {
          expect( value ).to.be.an( "object" );
      });
      it( "should provide property 'config'", () => {
          expect( value.config ).not.to.be( undefined );
          expect( value.config ).not.to.be( null      );
          expect( value.config ).to.be.a(   "string"  );
          expect( value.config === "./somewhere/over/the/rainbow.json" ).to.be.ok();
      });
      it( "should provide property 'dryrun'", () => {
          expect( value.dryrun ).not.to.be( undefined );
          expect( value.dryrun ).not.to.be( null      );
          expect( value.dryrun ).to.be.a(   "boolean"  );
          expect( value.dryrun === false ).to.be.ok();
      });
      it( "should provide property 'typedoc-plugin-markdown'", () => {
          expect( value[ "typedoc-plugin-markdown" ]).not.to.be( undefined );
          expect( value[ "typedoc-plugin-markdown" ]).not.to.be( null      );
          expect( value[ "typedoc-plugin-markdown" ]).to.be.a(   "boolean" );
          expect( value[ "typedoc-plugin-markdown" ]).to.be.ok();
      });
    });
  });
  describe( "Testing 'getTaskOptions' and 'toArgs' with options the task does not know (#145)", () => {
    const circular = { };
    circular.self  = circular;

    // task stub: provides only 'options()'
    const taskstub = ( values ) => ({ options: () => values });
    const expected = { config: "any.json", dryrun: false, "typedoc-plugin-markdown": true };

    [ "any", { any: true }, null, () => true, circular, 1n ].forEach(( value ) => {
      const options = { config: "any.json", dryrun: false, unknown: value };

      it( `'getTaskOptions' should drop an unknown option with value ${ util.inspect( value )}`, () => {
          expect( typedoc2md.getTaskOptions( taskstub( options ))).to.eql( expected );
          expect( options ).to.have.key( "unknown" );             // the options of the task are not changed
      });
      [ { text: "the options of the task", args: [ taskstub( options ) ] },
        { text: "parameter 'options'",     args: [ taskstub({ }), options ] }
      ].forEach(({ text, args }) => {
        it( `'toArgs' should drop an unknown option with value ${ util.inspect( value )} in ${ text }`, ( done ) => {
            typedoc2md.toArgs( env.grunt, ...args )
              .then(( result ) => {
                expect( result ).to.eql( expected );
                done();
               })
              .catch(( error ) => { done( error ); });
        });
      });
    });
  });
  describe( "Testing function 'toArgs' of module 'options/typedoc2md'", () => {
    it( "should be callable without parameter 'grunt' {grunt} but get rejected", ( done ) => {
        const errmsg  = "typedoc2md.js - Function 'toArgs': missing parameter 'grunt'.";
        expect(() => { typedoc2md.toArgs()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable without parameter 'task' {task} but get rejected", ( done ) => {
        const errmsg  = "typedoc2md.js - Function 'toArgs': missing parameter 'task'.";
        expect(() => { typedoc2md.toArgs( env.grunt )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and resolve", ( done ) => {
        expect(() => { typedoc2md.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value ).to.be.an( "object" );
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    /** *******************************************************************************************
     *
     *  Test options...
     *
     */// *****************************************************************************************
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve", ( done ) => {
        expect(() => { typedoc2md.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value ).to.be.an( "object" );
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve", ( done ) => {
        expect(() => { typedoc2md.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value        ).to.be.an( "object"  );
                                    expect( value.config ).to.be.a(  "string"  );
                                    expect( value.dryrun ).to.be.a(  "boolean" );
                                    expect( value[ "typedoc-plugin-markdown" ]).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
  });
  describe( "Testing the calls between the functions of module 'options/typedoc2md' (#54)", () => {
    const PLUGIN    = "typedoc-plugin-markdown";
    const originals = { ...typedoc2md };
    // task stub: provides only 'options()'
    const taskstub  = ( values ) => ({ options: () => values });

    // every test replaces functions of the module; the originals are restored afterwards
    afterEach(() => { Object.assign( typedoc2md, originals ); });

    it( "'getDryrun' and 'getMarkdown' should check their option with 'checkBoolean' (#145)", () => {
        typedoc2md.checkBoolean = ( option, value ) => `${ option } ${ value }`;
        expect( typedoc2md.getDryrun(   1 )).to.be( "dryrun 1"     );
        expect( typedoc2md.getMarkdown( 2 )).to.be( `${ PLUGIN } 2` );
    });
    it( "'getDryrun' should take the default from 'getOptions'", () => {
        typedoc2md.getOptions = () => ({ dryrun: "default" });
        expect( typedoc2md.getDryrun()).to.be( "default" );
    });
    it( "'getMarkdown' should take the default from 'getOptions'", () => {
        typedoc2md.getOptions = () => ({ [ PLUGIN ]: "default" });
        expect( typedoc2md.getMarkdown()).to.be( "default" );
    });
    it( "'getTaskOptions' should call 'getOptions', 'getDryrun' and 'getMarkdown'", () => {
        typedoc2md.getOptions  = () => ({ other: "default" });
        typedoc2md.getDryrun   = ( value ) => `dryrun ${ value }`;
        typedoc2md.getMarkdown = ( value ) => `markdown ${ value }`;
        expect( typedoc2md.getTaskOptions( taskstub({ dryrun: 1, [ PLUGIN ]: 2 })))
          .to.eql({ other: "default", dryrun: "dryrun 1", [ PLUGIN ]: "markdown 2" });
    });
    it( "'toArgs' should call 'getTaskOptions', 'getDryrun', 'getConfig' and 'getMarkdown'", ( done ) => {
        const calls = [];
        typedoc2md.getTaskOptions = ( task  ) => { calls.push( task ); return { dryrun: 1, config: 2, [ PLUGIN ]: 3 }; };
        typedoc2md.getDryrun      = ( value ) => `dryrun ${ value }`;
        typedoc2md.getConfig      = ( value ) => `config ${ value }`;
        typedoc2md.getMarkdown    = ( value ) => `markdown ${ value }`;
        typedoc2md.toArgs( env.grunt, "task" )
          .then(( value ) => {
            expect( calls ).to.eql([ "task" ]);
            expect( value ).to.eql({ dryrun: "dryrun 1", config: "config 2", [ PLUGIN ]: "markdown 3" });
            done();
           })
          .catch(( error ) => { done( error ); });
    });
    [ "getTaskOptions", "getDryrun", "getConfig", "getMarkdown" ].forEach(( name ) => {
      it( `'toArgs' should get rejected with the error of '${ name }'`, ( done ) => {
          const expected = new Error( `error of ${ name }` );
          typedoc2md[ name ] = () => { throw expected; };
          typedoc2md.toArgs( env.grunt, taskstub({ config: "any.json" }))
            .then((       ) => { done( new Error( "Should be rejected!" )); },
                  ( error ) => {
                    expect( error ).to.be( expected );
                    done();
             })
            .catch(( error ) => { done( error ); });
      });
    });
  });
});
