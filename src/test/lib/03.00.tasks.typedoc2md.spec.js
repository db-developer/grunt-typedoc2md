/**
 *  © 2024, slashtasks.org.
 */
const fs        = require( "node:fs"     );
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "03.00.tasks.typedoc2md.spec.js - Testing module 'lib/task/typedoc2md.js'", () => {
  let env;

  // mocha waits for the hook, so no test runs before the test environment is resolved (#55)
  before( async () => { env = await constants.env; });

  const tasks   = require( "../../lib/tasks/typedoc2md"   );

  describe( "Testing exports of module 'typedoc2md'", () => {
    it( "Function 'executeTypeDoc2MD' should exist", () => {
        expect( tasks.executeTypeDoc2MD ).not.to.be( undefined  );
        expect( tasks.executeTypeDoc2MD ).not.to.be( null       );
        expect( tasks.executeTypeDoc2MD ).to.be.a(   "function" );
    });
    it( "Function 'getTypeDoc' should exist", () => {
        expect( tasks.getTypeDoc        ).not.to.be( undefined  );
        expect( tasks.getTypeDoc        ).not.to.be( null       );
        expect( tasks.getTypeDoc        ).to.be.a(   "function" );
    });
    it( "Function 'readJSON' should exist", () => {
        expect( tasks.readJSON          ).not.to.be( undefined  );
        expect( tasks.readJSON          ).not.to.be( null       );
        expect( tasks.readJSON          ).to.be.a(   "function" );
    });
    it( "Function 'registerMultiTaskTypeDoc2MD' should exist", () => {
        expect( tasks.registerMultiTaskTypeDoc2MD ).not.to.be( undefined  );
        expect( tasks.registerMultiTaskTypeDoc2MD ).not.to.be( null       );
        expect( tasks.registerMultiTaskTypeDoc2MD ).to.be.a(   "function" );
    });
    it( "Function 'runTaskTypeDoc2MD' should exist", () => {
        expect( tasks.runTaskTypeDoc2MD ).not.to.be( undefined  );
        expect( tasks.runTaskTypeDoc2MD ).not.to.be( null       );
        expect( tasks.runTaskTypeDoc2MD ).to.be.a(   "function" );
    });
    it( "Function 'setMarkdownPlugin' should exist", () => {
        expect( tasks.setMarkdownPlugin ).not.to.be( undefined  );
        expect( tasks.setMarkdownPlugin ).not.to.be( null       );
        expect( tasks.setMarkdownPlugin ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'setMarkdownPlugin' of module 'typedoc2md'", () => {
    const MD = "typedoc-plugin-markdown";
    it( "should be callable without parameters and return an object without plugins", () => {
        expect( tasks.setMarkdownPlugin()).to.eql({ });
    });
    it( "should be callable with parameter 'config' null", () => {
        expect( tasks.setMarkdownPlugin( null, true  )).to.eql({ plugin: [ MD ]});
        expect( tasks.setMarkdownPlugin( null, false )).to.eql({ });
    });
    it( "should be callable with parameter 'config' undefined", () => {
        expect( tasks.setMarkdownPlugin( undefined, true  )).to.eql({ plugin: [ MD ]});
        expect( tasks.setMarkdownPlugin( undefined, false )).to.eql({ });
    });
    it( "should remove the markdown plugin, if parameter 'enabled' is null", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ "a", MD ]}, null )).to.eql({ plugin: [ "a" ]});
    });
    it( "should remove the markdown plugin, if parameter 'enabled' is undefined", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ MD, "a" ]})).to.eql({ plugin: [ "a" ]});
    });
    it( "should return the object passed as 'config'", () => {
        const config = { plugin: [ "a" ]};
        expect( tasks.setMarkdownPlugin( config, true )).to.be( config );
    });
    it( "should add the markdown plugin, if 'config' has no plugins", () => {
        expect( tasks.setMarkdownPlugin({ out: "x" }, true )).to.eql({ out: "x", plugin: [ MD ]});
    });
    it( "should append the markdown plugin to other plugins", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ "a", "b" ]}, true )).to.eql({ plugin: [ "a", "b", MD ]});
    });
    it( "should not add the markdown plugin twice", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ MD, "a" ]}, true )).to.eql({ plugin: [ MD, "a" ]});
    });
    it( "should remove only the markdown plugin", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ "a", MD, "b" ]}, false )).to.eql({ plugin: [ "a", "b" ]});
    });
    it( "should keep all plugins, if the markdown plugin is not listed (#23)", () => {
        expect( tasks.setMarkdownPlugin({ plugin: [ "a", "b" ]}, false )).to.eql({ plugin: [ "a", "b" ]});
    });
    it( "should not add a list of plugins, if 'config' has none and 'enabled' is false", () => {
        expect( tasks.setMarkdownPlugin({ out: "x" }, false )).to.eql({ out: "x" });
    });
  });
  describe( "Testing function 'getTypeDoc' of module 'typedoc2md'", () => {
    it( "should be callable without parameters and resolve", ( done ) => {
        // this resolves, because the package 'typedoc' is part of 'developer dependencies' by package.js
        expect(() => { tasks.getTypeDoc()
                            .then(( value ) => { done()},
                                  ( error ) => { done( error )})
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();            
    }).timeout( 5000 );
    it( "should be callable with parameters and get rejected (0)", ( done ) => {
        const errmsg = "Cannot find module 'no-such-package'";
        expect(() => { tasks.getTypeDoc( undefined, "no-such-package" )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();            
    });
    it( "should be callable with parameters and get rejected (1)", ( done ) => {
        const errmsg = "Cannot find module 'no-such-package'";
        expect(() => { tasks.getTypeDoc( env.grunt, "no-such-package" )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
  });
  describe( "Testing function 'readJSON' of module 'typedoc2md'", () => {
    it( "should be callable without parameters", ( done ) => {
        expect(() => {  const jsonobj = tasks.readJSON()
                        expect( jsonobj ).to.be( undefined );
                        done();
                     }).not.to.throwException(( error ) => { done( error )});
    });
    it( "should be callable with parameter 'grunt'", ( done ) => {
        expect(() => {  const jsonobj = tasks.readJSON( env.grunt )
                        expect( jsonobj ).to.be( undefined );
                        done();
                     }).not.to.throwException(( error ) => { done( error )});
    });
    it( "should be callable with parameter 'config' and fail", ( done ) => {
        const config = ".config/typedoc/does-not-exist.json";
        const errmsg = "error reading config '.config/typedoc/does-not-exist.json': "
        expect(() => {  tasks.readJSON( undefined, config );
                        done( new Error( "Should be rejected!" ));
                     }).to.throwException(( error ) => {
                        // console.log( error );
                        expect( error ).to.be.an( Error );
                        expect( error.message.startsWith( errmsg )).to.be.ok();
                        done();
                     });
    });
    it( "should be callable with parameters 'grunt' and 'config' (0)", ( done ) => {
        const config = ".config/typedoc/does-not-exist.json";
        const errmsg = "error reading config '.config/typedoc/does-not-exist.json': Unable to read";
        expect(() => {  tasks.readJSON( env.grunt, config );
                        done( new Error( "Should throw!" ));
                     }).to.throwException(( error ) => {
                        expect( error ).to.be.an( Error );
                        expect( error.message.startsWith( errmsg )).to.be.ok();
                        expect( error.cause ).to.be.an( Error );
                        done();
                     });
    });
    it( "should be callable with parameters 'grunt' and 'config' (1)", ( done ) => {
        const config = ".config/typedoc/typedoc.json";
        expect(() => {  const jsonobj = tasks.readJSON( env.grunt, config )
                        // console.log( jsonobj );
                        expect( jsonobj ).not.to.be( undefined );
                        expect( jsonobj ).not.to.be( null      );
                        expect( jsonobj ).to.be.an(  "object"  );
                        done();
                     }).to.throwException(( error ) => { done( error )})
    });
  });
  describe( "Testing function 'executeTypeDoc2MD' of module 'typedoc2md'", () => {
    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "executeTypeDoc2MD: Missing property 'obj'.";
        expect(() => { tasks.executeTypeDoc2MD()
                            .then(( value ) => { done( new Error( "Should be rejected!" ))},
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable with parameter 'obj' {object} but get rejected (0)", ( done ) => {
        const errmsg  = "executeTypeDoc2MD: Missing property 'obj.config'.";
        expect(() => { tasks.executeTypeDoc2MD( undefined, undefined, { })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable with parameter 'obj' {object} but get rejected (1)", ( done ) => {
        const config  = false;
        const errmsg  = "executeTypeDoc2MD: Missing property 'obj.typedoc-plugin-markdown'.";
        expect(() => { tasks.executeTypeDoc2MD( undefined, undefined, { config })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable with parameter 'obj' {object} but get rejected (2)", ( done ) => {
        const config  = false;
        const dryrun  = true;
        const errmsg  = "executeTypeDoc2MD: Missing property 'out' in the typedoc options.";
        expect(() => { tasks.executeTypeDoc2MD( undefined, undefined, { config, dryrun, "typedoc-plugin-markdown": false })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message ).to.be( errmsg );
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' and 'obj' {object} and resolve (3)", ( done ) => {
        const config  = ".config/typedoc/typedoc.json";
        const dryrun  = true;
        expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, dryrun, "typedoc-plugin-markdown": false })
                            .then((  value ) => { done()})
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected without 'out' (4)", ( done ) => {
        const config  = false;
        const errmsg  = "executeTypeDoc2MD: Missing property 'out' in the typedoc options.";
        expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": false })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message ).to.be( errmsg );
                                    done();
                             })
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    });
    for ( const out of [ null, undefined, "" ]) {
      for ( const dryrun of [ false, true ]) {
      it( `should get rejected before typedoc runs, if 'out' is ${ JSON.stringify( out )} and 'dryrun' ${ dryrun } (#92, #113)`, ( done ) => {
          const errmsg = "executeTypeDoc2MD: Missing property 'out' in the typedoc options.";
          const grunt  = { file:    { readJSON: () => ({ entryPoints: [ "src/test/templates/index.ts" ], out })},
                           verbose: { ok: () => {}}};
          expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", dryrun, "typedoc-plugin-markdown": true })
                              .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                    ( error ) => {
                                      expect( error ).to.be.an( Error );
                                      expect( error.message ).to.be( errmsg );
                                      done();
                               })
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      });
      }
    }

    // typedoc removes the folder 'out' before it writes, so the files found
    // afterwards were written by the run of the test
    const OUT  = "dist/testdocs";
    const RUNS = [
      { config: "typedoc.json",         enabled: true,  file: "README.md",  other: "index.html" },
      { config: "typedoc.json",         enabled: false, file: "index.html", other: "README.md"  },
      { config: "other.1.typedoc.json", enabled: true,  file: "README.md",  other: "index.html" },
      { config: "other.1.typedoc.json", enabled: false, file: "index.html", other: "README.md"  },
      { config: "other.2.typedoc.json", enabled: true,  file: "README.md",  other: "index.html" }
    ];
    for ( const { config, enabled, file, other } of RUNS ) {
      it( `should write '${ file }' with '${ config }' and 'typedoc-plugin-markdown: ${ enabled }' (#92)`, ( done ) => {
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config: `.config/typedoc/${ config }`, "typedoc-plugin-markdown": enabled })
                              .then((  value ) => {
                                expect( fs.existsSync( `${ OUT }/${ file  }` )).to.be( true  );
                                expect( fs.existsSync( `${ OUT }/${ other }` )).to.be( false );
                                done();
                               })
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
    }

    // the task fails if typedoc reports an error; errors before the output is
    // written keep the folder 'out' as it is
    const TMP    = "src/test/tmp";
    const ERRORS = [
      { title: "a type error in the source",      options: { entryPoints: [ `${ TMP }/broken.ts` ]}},
      { title: "an entry point without a file",   options: { entryPoints: [ `${ TMP }/no-such-file.ts` ]}},
      { title: "an unknown typedoc option",       options: { entryPoints: [ `${ TMP }/index.ts` ], nosuchoption: true }},
      { title: "a plugin that cannot be loaded",  options: { entryPoints: [ `${ TMP }/index.ts` ], plugin: [ "no-such-plugin" ]}}
    ];
    /** Returns a stub of grunt, whose 'readJSON' returns the typedoc options. */
    function getGrunt( options ) {
      return { file:    { readJSON: () => ({ compilerOptions: { types: [] }, ...options })},
               verbose: { ok: () => {}}};
    }
    for ( const { title, options } of ERRORS ) {
      it( `should get rejected and keep the folder 'out', if typedoc reports ${ title } (#100)`, ( done ) => {
          const out    = `${ TMP }/errors`;
          const errmsg = "executeTypeDoc2MD: typedoc reported errors.";
          fs.mkdirSync( out, { recursive: true });
          fs.writeFileSync( `${ out }/own.md`, "# own\n" );
          expect(() => { tasks.executeTypeDoc2MD( getGrunt({ ...options, out }), undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                              .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                    ( error ) => {
                                      expect( error ).to.be.an( Error );
                                      expect( error.message ).to.be( errmsg );
                                      expect( fs.readdirSync( out )).to.eql([ "own.md" ]);
                                      done();
                               })
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
    }
    it( "should get rejected, if typedoc cannot write the output (#100)", ( done ) => {
        const errmsg = "executeTypeDoc2MD: typedoc reported errors.";
        const grunt  = getGrunt({ entryPoints: [ `${ TMP }/index.ts` ], out: `${ TMP }/index.ts/file-not-folder` });
        expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    expect( error ).to.be.an( Error );
                                    expect( error.message ).to.be( errmsg );
                                    done();
                             })
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    }).timeout( 40000 );
    it( "should resolve and write the output, if typedoc reports only a warning (#100)", ( done ) => {
        const out      = `${ TMP }/warnings`;
        const grunt    = getGrunt({ entryPoints: [ `${ TMP }/warning.ts` ], out });
        const warn     = console.warn;
        const warnings = [];
        console.warn   = ( message ) => { warnings.push( message )};
        expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                            .finally(() => { console.warn = warn })
                            .then((  value ) => {
                              expect( warnings.join( "\n" )).to.contain( "missing" );
                              expect( fs.existsSync( `${ out }/README.md` )).to.be( true );
                              done();
                             })
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    }).timeout( 40000 );
  });
  describe( "Testing function 'runTaskTypeDoc2MD' of module 'typedoc2md'", () => {
    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "typedoc2md.js - Function 'toArgs': missing parameter 'grunt'.";
        expect(() => { tasks.runTaskTypeDoc2MD()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable without parameter 'grunt' {grunt} but get rejected", ( done ) => {
        const errmsg = "typedoc2md.js - Function 'toArgs': missing parameter 'task'.";
        expect(() => { tasks.runTaskTypeDoc2MD( env.grunt )
                            .then(( value ) => { done( new Error( "Should be rejected!" ))},
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' {grunt} and 'task' {task} but get rejected", ( done ) => {
        const errmsg = "error reading config './somewhere/over/the/rainbow.json': ";
        expect(() => { tasks.runTaskTypeDoc2MD( env.grunt, env.task )
                            .then(( value ) => { done( new Error( "Should be rejected!" ))},
                                  ( error ) => {
                                    // console.log( message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { /* console.error( error ); */ done( error ); });
                     }).not.to.throwException();
    }).timeout( 40000 );
  });
  describe( "Testing function 'registerMultiTaskTypeDoc2MD' of module 'typedoc2md'", () => {
    const errmsg = "Cannot read properties of undefined (reading 'registerMultiTask')";
    it( "should not be callable without parameters", () => {
        expect(() => { tasks.registerMultiTaskTypeDoc2MD(); }).to.throwException(( error ) => {
          // console.log( error );
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsg );
        });
    });
    it( "should be callable with parameter 'grunt' {grunt}", () => {
        expect(() => { tasks.registerMultiTaskTypeDoc2MD( env.grunt ); }).not.to.throwException();
    });
  });
});
