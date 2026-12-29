/**
 *  © 2024 - 2026, db-developer.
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
    it( "Function 'createReaders' should exist (#151)", () => {
        expect( tasks.createReaders     ).not.to.be( undefined  );
        expect( tasks.createReaders     ).not.to.be( null       );
        expect( tasks.createReaders     ).to.be.a(   "function" );
    });
    it( "Function 'createTaskFunction' should exist (#145)", () => {
        expect( tasks.createTaskFunction ).not.to.be( undefined  );
        expect( tasks.createTaskFunction ).not.to.be( null       );
        expect( tasks.createTaskFunction ).to.be.a(   "function" );
    });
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
    it( "Function 'hasTarget' should exist (#170)", () => {
        expect( tasks.hasTarget         ).not.to.be( undefined  );
        expect( tasks.hasTarget         ).not.to.be( null       );
        expect( tasks.hasTarget         ).to.be.a(   "function" );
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
    // typedoc accepts a string for its option 'plugin', as a list with one entry (#154)
    const STRINGS = [
      { title: "another plugin",      plugin: "a", enabled: true,  expected: [ "a", MD ]},
      { title: "another plugin",      plugin: "a", enabled: false, expected: [ "a" ]},
      { title: "the markdown plugin", plugin: MD,  enabled: true,  expected: [ MD ]},
      { title: "the markdown plugin", plugin: MD,  enabled: false, expected: []},
      { title: "an empty string",     plugin: "",  enabled: true,  expected: [ "", MD ]},
      { title: "an empty string",     plugin: "",  enabled: false, expected: [ "" ]}
    ];
    for ( const { title, plugin, enabled, expected } of STRINGS ) {
      it( `should treat a string as a list with one entry: ${ title }, 'enabled' is ${ enabled } (#154)`, () => {
          const config = { plugin };
          expect( tasks.setMarkdownPlugin( config, enabled )).to.be( config );
          expect( config.plugin ).to.be.an( "array" );               // 'eql' takes "a" for [ "a" ]
          expect( config ).to.eql({ plugin: expected });
      });
    }
    for ( const plugin of [ null, undefined ]) {
      it( `should add the markdown plugin, if 'plugin' is ${ plugin } (#154)`, () => {
          expect( tasks.setMarkdownPlugin({ plugin }, true )).to.eql({ plugin: [ MD ]});
      });
      it( `should keep 'plugin' ${ plugin }, if 'enabled' is false (#154)`, () => {
          expect( tasks.setMarkdownPlugin({ plugin }, false ).plugin ).to.be( plugin );
      });
    }
    it( "should not add a list of plugins, if 'config' has none and 'enabled' is false", () => {
        expect( tasks.setMarkdownPlugin({ out: "x" }, false )).to.eql({ out: "x" });
    });
  });
  describe( "Testing function 'createReaders' of module 'typedoc2md' (#151)", () => {
    const MD       = "typedoc-plugin-markdown";
    const original = tasks.setMarkdownPlugin;

    afterEach(() => { tasks.setMarkdownPlugin = original; });

    /** Returns a stub of typedoc with the classes of its option readers. */
    function readersstub() {
      return { TypeDocReader:     class { order = 100; },
               PackageJsonReader: class { order = 150; },
               TSConfigReader:    class { order = 200; }};
    }
    /** Runs the last reader after typedoc has found the list 'found'; returns the values it sets. */
    function readPlugins( found, plugins, enabled ) {
      const values  = [];
      const options = { getValue: ( name    ) => ( name === "plugin" ? found : undefined ),
                        setValue: ( ...args ) => { values.push( args ); }};
      tasks.createReaders( readersstub(), plugins, enabled ).pop().read( options );
      return values;
    }
    [ undefined, null ].forEach(( value ) => {
      it( `should throw a TypeError if parameter 'typedoc' is ${ value }`, () => {
          expect(() => { tasks.createReaders( value, [], true ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
          });
      });
      it( `should keep the list typedoc has found if parameter 'plugins' is ${ value }`, () => {
          expect( readPlugins([ "a" ],     value, true  )).to.eql([[ "plugin", [ "a", MD ]]]);
          expect( readPlugins([ "a", MD ], value, false )).to.eql([[ "plugin", [ "a"     ]]]);
          expect( readPlugins([],          value, true  )).to.eql([[ "plugin", [ MD      ]]]);
          expect( readPlugins([],          value, false )).to.eql([[ "plugin", []]]);
      });
      it( `should remove the markdown plugin if parameter 'enabled' is ${ value }`, () => {
          expect( readPlugins([], [ "a", MD ], value )).to.eql([[ "plugin", [ "a" ]]]);
      });
    });
    it( "should use the list 'plugins' instead of the list typedoc has found", () => {
        expect( readPlugins([ "found" ],     [ "a", "b" ], true  )).to.eql([[ "plugin", [ "a", "b", MD ]]]);
        expect( readPlugins([ "found", MD ], [ "a", MD  ], false )).to.eql([[ "plugin", [ "a"          ]]]);
    });
    it( "should use an empty list 'plugins', too", () => {
        expect( readPlugins([ "found" ], [], true  )).to.eql([[ "plugin", [ MD ]]]);
        expect( readPlugins([ "found" ], [], false )).to.eql([[ "plugin", []]]);
    });
    it( "should use a string 'plugins' as a list with one entry (#154)", () => {
        expect( readPlugins([ "found" ], "a", true  )).to.eql([[ "plugin", [ "a", MD ]]]);
        expect( readPlugins([ "found" ], MD,  true  )).to.eql([[ "plugin", [ MD      ]]]);
        expect( readPlugins([ "found" ], MD,  false )).to.eql([[ "plugin", []]]);
        const [[ , plugins ]] = readPlugins([ "found" ], "a", false );
        expect( plugins ).to.be.an( "array" );                       // 'eql' takes "a" for [ "a" ]
        expect( plugins ).to.eql([ "a" ]);
    });
    it( "should not change the list typedoc has found", () => {
        const found = [ "a" ];
        readPlugins( found, undefined, true );
        expect( found ).to.eql([ "a" ]);
    });
    it( "should call 'setMarkdownPlugin' with the list and 'enabled'", () => {
        const calls = [];
        tasks.setMarkdownPlugin = ( ...args ) => { calls.push( args ); return { plugin: [ "changed" ]}; };
        expect( readPlugins([], [ "a" ], "enabled" )).to.eql([[ "plugin", [ "changed" ]]]);
        expect( calls ).to.eql([[{ plugin: [ "a" ]}, "enabled" ]]);
    });
    it( "should pass the error of 'setMarkdownPlugin' on", () => {
        const expected = new Error( "error of setMarkdownPlugin" );
        tasks.setMarkdownPlugin = () => { throw expected; };
        expect(() => { readPlugins([], [], true ); }).to.throwException(( error ) => {
          expect( error ).to.be( expected );
        });
    });
    it( "should return the default readers of typedoc and an own reader", () => {
        const stub    = readersstub();
        const readers = tasks.createReaders( stub, [], true );
        expect( readers.length ).to.be( 4 );
        expect( readers[ 0 ]).to.be.a( stub.TypeDocReader     );
        expect( readers[ 1 ]).to.be.a( stub.PackageJsonReader );
        expect( readers[ 2 ]).to.be.a( stub.TSConfigReader    );
        expect( readers[ 3 ].name ).to.be( "grunt-typedoc2md" );
        expect( readers[ 3 ].read ).to.be.a( "function" );
    });
    it( "should let the own reader run after the readers of the installed typedoc", ( done ) => {
        tasks.getTypeDoc()
          .then(( typedoc ) => {
            const readers = tasks.createReaders( typedoc, [], true );
            const own     = readers.pop();
            readers.forEach(({ name, order }) => {
              expect( name  ).to.be.a( "string" );
              expect( order ).to.be.lessThan( own.order );
            });
            done();
           })
          .catch(( error ) => { done( error ); });
    }).timeout( 5000 );
    it( "should keep the own reader out of the packages of a project", () => {
        expect( tasks.createReaders( readersstub(), [], true ).pop().supportsPackages ).to.be( false );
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
    it( "should be callable without parameters", () => {
        expect( tasks.readJSON()).to.be( undefined );
    });
    it( "should be callable with parameter 'grunt'", () => {
        expect( tasks.readJSON( env.grunt )).to.be( undefined );
    });
    it( "should be callable with parameter 'config' and fail", () => {
        const config = ".config/typedoc/does-not-exist.json";
        const errmsg = "error reading config '.config/typedoc/does-not-exist.json': "
        expect(() => { tasks.readJSON( undefined, config ); }).to.throwException(( error ) => {
          // console.log( error );
          expect( error ).to.be.an( Error );
          expect( error.message.startsWith( errmsg )).to.be.ok();
        });
    });
    it( "should be callable with parameters 'grunt' and 'config' (0)", () => {
        const config = ".config/typedoc/does-not-exist.json";
        const errmsg = "error reading config '.config/typedoc/does-not-exist.json': Unable to read";
        expect(() => { tasks.readJSON( env.grunt, config ); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.message.startsWith( errmsg )).to.be.ok();
          expect( error.cause ).to.be.an( Error );
        });
    });
    it( "should be callable with parameters 'grunt' and 'config' (1)", () => {
        const config = ".config/typedoc/typedoc.json";
        expect(() => { tasks.readJSON( env.grunt, config ); }).not.to.throwException();
        expect( tasks.readJSON( env.grunt, config )).to.eql({
          entryPoints:     [ "src/test/templates/index.ts" ],
          out:             "./dist/testdocs",
          compilerOptions: { types: [] }
        });
    });
  });
  describe( "Testing function 'hasTarget' of module 'typedoc2md' (#170)", () => {
    const outputs = [{ name: "json", path: "api.json" }];
    const TARGETS = [
      undefined, null, { },
      // an empty path: typedoc would take it, although 'outputs' or another option names a target
      ...[ "out", "html", "json", "markdown" ].flatMap(( name ) => [ null, "" ].flatMap(( value ) => [{ [ name ]: value }, { [ name ]: value, outputs }])),
      { html: "docs", json: "" },
      ...[ undefined, null, "", { }, 1, [ ]].map(( value ) => ({ outputs: value }))
    ];
    for ( const config of TARGETS ) {
      it( `should return false for ${ JSON.stringify( config )}`, () => {
          expect( tasks.hasTarget( config )).to.be( false );
      });
    }
    for ( const config of [{ out: "docs" }, { html: "docs" }, { json: "api.json" }, { markdown: "docs" }, { outputs }, { out: "docs", outputs }, { out: "docs", json: "" }]) {
      it( `should return true for ${ JSON.stringify( config )}`, () => {
          expect( tasks.hasTarget( config )).to.be( true );
      });
    }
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
        const errmsg  = "executeTypeDoc2MD: Missing property 'out' in the typedoc options ('outputs', 'html', 'json' or 'markdown' can replace it).";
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
        const errmsg  = "executeTypeDoc2MD: Missing property 'out' in the typedoc options ('outputs', 'html', 'json' or 'markdown' can replace it).";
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
          const errmsg = "executeTypeDoc2MD: Missing property 'out' in the typedoc options ('outputs', 'html', 'json' or 'markdown' can replace it).";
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
      { title: "the unsupported key 'extends'",   options: { entryPoints: [ `${ TMP }/index.ts` ], extends: [ "./base.json" ]}},
      { title: "a plugin that cannot be loaded",  options: { entryPoints: [ `${ TMP }/index.ts` ], plugin: [ "no-such-plugin" ]}},
      { title: "an error of a plugin during the validation", options: { entryPoints: [ `${ TMP }/index.ts` ], plugin: [ `./${ TMP }/validation.error.js` ]}}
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

    // typedoc accepts a string for its option 'plugin'; 'plugin.js' logs a warning when it is loaded
    const PLUGINS = [
      { plugin: `./${ TMP }/plugin.js`,    enabled: true,  loaded: true,  file: "README.md",  other: "index.html" },
      { plugin: "typedoc-plugin-markdown", enabled: false, loaded: false, file: "index.html", other: "README.md"  }
    ];
    for ( const { plugin, enabled, loaded, file, other } of PLUGINS ) {
      it( `should write '${ file }' with the string '${ plugin }' as 'plugin' and 'typedoc-plugin-markdown: ${ enabled }' (#154)`, ( done ) => {
          const out      = `${ TMP }/plugin.${ enabled }`;
          const grunt    = getGrunt({ entryPoints: [ `${ TMP }/index.ts` ], out, plugin });
          const warn     = console.warn;
          const warnings = [];
          console.warn   = ( message ) => { warnings.push( message )};
          expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": enabled })
                              .finally(() => { console.warn = warn })
                              .then((  value ) => {
                                expect( warnings.join( "\n" ).includes( "plugin.js is loaded" )).to.be( loaded );
                                expect( fs.existsSync( `${ out }/${ file  }` )).to.be( true  );
                                expect( fs.existsSync( `${ out }/${ other }` )).to.be( false );
                                done();
                               })
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
    }
    it( "should ignore '$schema' in the typedoc options and write the output (#157)", ( done ) => {
        const out   = `${ TMP }/schema`;
        const grunt = getGrunt({ $schema: "https://typedoc.org/schema.json", entryPoints: [ `${ TMP }/index.ts` ], out });
        expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                            .then((  value ) => {
                              expect( fs.existsSync( `${ out }/README.md` )).to.be( true );
                              done();
                             })
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    }).timeout( 40000 );
    it( "should write the output, if the typedoc option 'options' names a file with 'extends' and paths relative to it (#157)", ( done ) => {
        const dir   = `${ TMP }/extends`;
        const out   = `${ dir }/docs`;
        const grunt = getGrunt({ options: `${ dir }/typedoc.json`, out });
        fs.mkdirSync( dir, { recursive: true });
        fs.writeFileSync( `${ dir }/base.json`,    JSON.stringify({ entryPoints: [ "../index.ts" ]}));
        fs.writeFileSync( `${ dir }/typedoc.json`, JSON.stringify({ extends: [ "./base.json" ]}));
        expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                            .then((  value ) => {
                              expect( fs.existsSync( `${ out }/README.md` )).to.be( true );
                              done();
                             })
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException();
    }).timeout( 40000 );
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

    // the typedoc options that say whether and where typedoc writes its output (#170)
    /** Creates the folder with a file of its own, runs the task and resolves with the files found afterwards. */
    function getFiles( dir, options, enabled = true ) {
      fs.mkdirSync( dir, { recursive: true });
      fs.writeFileSync( `${ dir }/own.md`, "# own\n" );
      return tasks.executeTypeDoc2MD( getGrunt({ entryPoints: [ `${ TMP }/index.ts` ], ...options }), undefined, { config: "any.json", "typedoc-plugin-markdown": enabled })
                  .then(() => fs.readdirSync( dir ));
    }
    const EMIT = `${ TMP }/emit`;
    for ( const { title, options } of [
      { title: "the file named by 'config', with 'out'",     options: { emit: "none", out: EMIT }},
      { title: "the file named by 'config', with 'outputs'", options: { emit: "none", outputs: [{ name: "json", path: `${ EMIT }/api.json` }]}},
      { title: "a configuration file of typedoc",            options: { options: `${ TMP }/emit.json`, out: EMIT }}
    ]) {
      it( `should resolve and write nothing, if 'emit' is 'none' in ${ title } (#170)`, ( done ) => {
          fs.writeFileSync( `${ TMP }/emit.json`, JSON.stringify({ emit: "none" }));
          getFiles( EMIT, options )
            .then(( files ) => {
              expect( files ).to.eql([ "own.md" ]);
              done();
             })
            .catch(( error ) => { done( error )});
      }).timeout( 40000 );
    }
    it( "should still get rejected for an error in the source, if 'emit' is 'none' (#170)", ( done ) => {
        getFiles( EMIT, { emit: "none", out: EMIT, entryPoints: [ `${ TMP }/broken.ts` ]})
          .then(() => { done( new Error( "Should be rejected!" )); },
                ( error ) => {
                  expect( error.message ).to.be( "executeTypeDoc2MD: typedoc reported errors." );
                  done();
           })
          .catch(( error ) => { done( error )});
    }).timeout( 40000 );

    const TARGET = `${ TMP }/target`;
    for ( const { title, name, options, found, missing } of [
      { title: "every output of the list 'outputs'",      name: "outputs",  found: [ "md/README.md", "html/index.html", "own.md" ], missing: [ ],
        options: { outputs: [{ name: "markdown", path: `${ TARGET }/outputs/md` }, { name: "html", path: `${ TARGET }/outputs/html` }]}},
      { title: "only the JSON file, if 'json' is set",    name: "json",     found: [ "api.json",   "own.md" ], missing: [ "README.md", "index.html" ],
        options: { json:     `${ TARGET }/json/api.json` }},
      { title: "only HTML, if 'html' is set",             name: "html",     found: [ "index.html"           ], missing: [ "README.md"               ],
        options: { html:     `${ TARGET }/html`          }},
      { title: "only Markdown, if 'markdown' is set",     name: "markdown", found: [ "README.md"            ], missing: [ "index.html"              ],
        options: { markdown: `${ TARGET }/markdown`      }}
    ]) {
      it( `should write ${ title }, without 'out' (#170)`, ( done ) => {
          const dir = `${ TARGET }/${ name }`;
          getFiles( dir, options )
            .then(() => {
              for ( const file of found   ) { expect( fs.existsSync( `${ dir }/${ file }` )).to.be( true  ); }
              for ( const file of missing ) { expect( fs.existsSync( `${ dir }/${ file }` )).to.be( false ); }
              done();
             })
            .catch(( error ) => { done( error )});
      }).timeout( 40000 );
    }
    // typedoc itself rejects these values, before it writes
    for ( const { title, options, enabled } of [
      { title: "'outputs' is no list",                               options: { outputs:  "any"      }, enabled: true  },
      { title: "'markdown' is set and the markdown plugin is off",   options: { markdown: `${ TARGET }/off` }, enabled: false }
    ]) {
      it( `should get rejected and write nothing, if ${ title } (#170)`, ( done ) => {
          getFiles( `${ TARGET }/off`, options, enabled )
            .then(() => { done( new Error( "Should be rejected!" )); },
                  ( error ) => {
                    expect( error.message ).to.be( "executeTypeDoc2MD: typedoc reported errors." );
                    expect( fs.readdirSync( `${ TARGET }/off` )).to.eql([ "own.md" ]);
                    done();
             })
            .catch(( error ) => { done( error )});
      }).timeout( 40000 );
    }

    // the checks of the typedoc option 'validation'; 'validation.ts' contains
    // one finding for each of these three (#150)
    const FINDINGS = { notExported: "NotExported", invalidLink: "NoSuchSymbol", notDocumented: "notDocumented" };
    const NAMES    = Object.keys( FINDINGS );

    /**
     *  Runs the task for 'validation.ts' and resolves with the warnings of typedoc.
     *  Without 'disableSources', typedoc also warns if git has no remote 'origin'.
     */
    function getWarnings( options ) {
      const grunt    = getGrunt({ entryPoints: [ `${ TMP }/validation.ts` ], disableSources: true, ...options });
      const warn     = console.warn;
      const warnings = [];
      console.warn   = ( message ) => { warnings.push( message )};
      return tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", "typedoc-plugin-markdown": true })
                  .finally(() => { console.warn = warn })
                  .then(() => warnings );
    }
    for ( const name of NAMES ) {
      it( `should report the finding of the check '${ name }' as a warning, and nothing of the checks that are off (#150)`, ( done ) => {
          const validation = Object.fromEntries( NAMES.map(( check ) => [ check, check === name ]));
          getWarnings({ validation, out: `${ TMP }/validation.${ name }` })
            .then(( warnings ) => {
              expect( warnings.length ).to.be( 1 );
              expect( warnings[ 0 ]).to.contain( FINDINGS[ name ]);
              done();
             })
            .catch(( error ) => { done( error )});
      }).timeout( 40000 );
    }
    it( "should report nothing, if the option 'validation' is false (#150)", ( done ) => {
        getWarnings({ validation: false, out: `${ TMP }/validation.off` })
          .then(( warnings ) => {
            expect( warnings ).to.eql([]);
            done();
           })
          .catch(( error ) => { done( error )});
    }).timeout( 40000 );
    it( "should resolve and write the output with warnings of the validation, also if typedoc is to treat them as errors (#150)", ( done ) => {
        const out = `${ TMP }/validation.on`;
        getWarnings({ validation: true, treatWarningsAsErrors: true, treatValidationWarningsAsErrors: true, out })
          .then(( warnings ) => {
            expect( warnings.length ).to.be( NAMES.length );
            expect( fs.existsSync( `${ out }/README.md` )).to.be( true );
            done();
           })
          .catch(( error ) => { done( error )});
    }).timeout( 40000 );

    // typedoc reads further files on its own; the typedoc options 'options' and
    // 'tsconfig' name them, so no such file is needed in the project root
    const PLUGIN = "typedoc-plugin-markdown";
    const FILES  = [
      { option: "options",  name: "typedoc.json",  getContent: ( plugin ) => ({ plugin })},
      { option: "tsconfig", name: "tsconfig.json", getContent: ( plugin ) => ({ typedocOptions: { plugin }, files: [ "../index.ts" ]})}
    ];
    const LISTS  = [
      { enabled: true,  plugin: [],         file: "README.md",  other: "index.html" },
      { enabled: false, plugin: [ PLUGIN ], file: "index.html", other: "README.md"  }
    ];
    for ( const { option, name, getContent } of FILES ) {
      for ( const { enabled, plugin, file, other } of LISTS ) {
        it( `should write '${ file }' with '${ PLUGIN }: ${ enabled }', if '${ name }' has the list ${ JSON.stringify( plugin )} (#151)`, ( done ) => {
            const dir   = `${ TMP }/optionfiles`;
            const out   = `${ dir }/docs`;
            const grunt = getGrunt({ entryPoints: [ `${ TMP }/index.ts` ], out, [ option ]: `${ dir }/${ name }` });
            fs.mkdirSync( dir, { recursive: true });
            fs.writeFileSync( `${ dir }/${ name }`, JSON.stringify( getContent( plugin )));
            expect(() => { tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", [ PLUGIN ]: enabled })
                                .then((  value ) => {
                                  expect( fs.existsSync( `${ out }/${ file  }` )).to.be( true  );
                                  expect( fs.existsSync( `${ out }/${ other }` )).to.be( false );
                                  done();
                                 })
                                .catch(( error ) => { done( error )});
                         }).not.to.throwException();
        }).timeout( 40000 );
      }
    }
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
  describe( "Testing function 'createTaskFunction' of module 'typedoc2md' (#145)", () => {
    const GRUNT = { };

    /** Runs the task function with 'run' and resolves with the arguments of 'done'. */
    function runTask( run ) {
      return new Promise(( resolve ) => {
        const task = { async: () => ( ...args ) => { resolve({ args, task }); }};
        expect( tasks.createTaskFunction( GRUNT, run ).call( task )).to.be( undefined );
      });
    }
    [ undefined, null ].forEach(( value ) => {
      it( `should throw a TypeError if parameter 'grunt' is ${ value }`, () => {
          expect(() => { tasks.createTaskFunction( value ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
            expect( error.message ).to.be( "createTaskFunction: missing parameter 'grunt'" );
          });
      });
      it( `should use 'runTaskTypeDoc2MD' if parameter 'run' is ${ value }`, ( done ) => {
          const original = tasks.runTaskTypeDoc2MD;
          const expected = new Error( "error of runTaskTypeDoc2MD" );
          tasks.runTaskTypeDoc2MD = async () => { throw expected; };
          runTask( value )
            .then(({ args }) => {
              expect( args.length ).to.be( 1 );
              expect( args[ 0 ]).to.be( expected );
              done();
             })
            .catch(( error ) => { done( error ); })
            .finally(() => { tasks.runTaskTypeDoc2MD = original; });
      });
    });
    it( "should call 'run' with 'grunt' and the task, and end the task without arguments when it resolves", ( done ) => {
        const calls = [];
        runTask( async ( ...args ) => { calls.push( args ); return "result"; })
          .then(({ args, task }) => {
            expect( args ).to.eql([]);
            expect( calls.length ).to.be( 1 );
            expect( calls[ 0 ].length ).to.be( 2 );
            expect( calls[ 0 ][ 0 ]).to.be( GRUNT );
            expect( calls[ 0 ][ 1 ]).to.be( task  );
            done();
           })
          .catch(( error ) => { done( error ); });
    });
    [ { text: "rejects", run: async ( error ) => { throw error; }},
      { text: "throws",  run:       ( error ) => { throw error; }}
    ].forEach(({ text, run }) => {
      it( `should end the task with the error when 'run' ${ text }`, ( done ) => {
          const expected = new TypeError( "error of run" );
          runTask(() => run( expected ))
            .then(({ args }) => {
              expect( args.length ).to.be( 1 );
              expect( args[ 0 ]).to.be( expected );
              done();
             })
            .catch(( error ) => { done( error ); });
      });
      [ undefined, null, false, "text" ].forEach(( value ) => {
        it( `should end the task with an error when 'run' ${ text } with ${ JSON.stringify( value )}`, ( done ) => {
            runTask(() => run( value ))
              .then(({ args }) => {
                expect( args.length ).to.be( 1 );
                expect( args[ 0 ]).to.be.an( Error );
                expect( args[ 0 ].message ).to.be( String( value ));
                done();
               })
              .catch(( error ) => { done( error ); });
        });
      });
    });
  });
  describe( "Testing the calls between the functions of module 'typedoc2md' (#54)", () => {
    const PLUGIN    = "typedoc-plugin-markdown";
    const originals = { ...tasks };
    let   calls;

    /** Returns a stub of grunt, which records its log messages and the registered task. */
    function gruntstub() {
      return { log:               { ok:    ( message ) => { calls.push([ "log.ok",     message ]); },
                                    error: ( message ) => { calls.push([ "log.error",  message ]); }},
               verbose:           { ok:    ( message ) => { calls.push([ "verbose.ok", message ]); }},
               registerMultiTask: ( ...args ) => { calls.push([ "registerMultiTask", ...args ]); }};
    }
    /** Returns a stub of typedoc, which records the steps of a run without errors; 'emit' is the value of this typedoc option. */
    function typedocstub( emit = "docs" ) {
      const app = { logger:          { hasErrors: () => false },
                    options:         { getValue: ( name ) => ({ emit })[ name ]},
                    convert:         async (         ) => { calls.push([ "convert" ]); return "project"; },
                    validate:        ( project       ) => { calls.push([ "validate", project ]); },
                    generateOutputs: async ( project ) => { calls.push([ "generateOutputs", project ]); return "result"; }};
      return { Application: { bootstrapWithPlugins: async ( ...args ) => { calls.push([ "bootstrap", ...args ]); return app; }}};
    }

    // every test replaces functions of the module; the originals are restored afterwards
    beforeEach(() => { calls = []; });
    afterEach(()  => { Object.assign( tasks, originals ); });

    it( "'executeTypeDoc2MD' should call 'getTypeDoc', 'readJSON' and 'createReaders' and log with 'verbose'", ( done ) => {
        const grunt   = gruntstub();
        const typedoc = typedocstub();
        tasks.getTypeDoc        = async ( ...args ) => { calls.push([ "getTypeDoc", ...args ]); return typedoc; };
        tasks.readJSON          = ( ...args ) => { calls.push([ "readJSON", ...args ]); return { out: "out", plugin: [ "a" ]}; };
        tasks.createReaders     = ( ...args ) => { calls.push([ "createReaders", ...args ]); return "readers"; };
        tasks.executeTypeDoc2MD( grunt, undefined, { config: "any.json", dryrun: false, [ PLUGIN ]: "enabled" })
          .then(( value ) => {
            expect( value ).to.be( "result" );
            expect( calls ).to.eql([
              [ "getTypeDoc",        grunt                           ],
              [ "readJSON",          grunt, "any.json"               ],
              [ "verbose.ok",        "Will execute: typedoc with config {\"out\":\"out\",\"plugin\":[\"a\"]}" ],
              [ "createReaders",     typedoc, [ "a" ], "enabled"     ],
              [ "bootstrap",         { out: "out" }, "readers"       ],
              [ "convert"                                            ],
              [ "validate",          "project"                       ],
              [ "generateOutputs",   "project"                       ]
            ]);
            done();
           })
          .catch(( error ) => { done( error ); });
    });
    it( "'executeTypeDoc2MD' should only log the typedoc options in a dry run and resolve with 'obj'", ( done ) => {
        const obj = { config: "any.json", dryrun: true, [ PLUGIN ]: true };
        tasks.getTypeDoc        = async () => typedocstub();
        tasks.readJSON          = () => ({ out: "out" });
        tasks.executeTypeDoc2MD( gruntstub(), undefined, obj )
          .then(( value ) => {
            expect( value ).to.be( obj );
            expect( calls ).to.eql([[ "log.ok", `Will execute: typedoc with config {"out":"out","plugin":["${ PLUGIN }"]}` ]]);
            done();
           })
          .catch(( error ) => { done( error ); });
    });

    // the message shows the list 'plugin' that applies; 'createReaders' still
    // gets the one of the file, because without it the list of typedoc counts
    const PLUGINS = [
      { enabled: true,  plugin: undefined,       logged: [ PLUGIN ]      },
      { enabled: true,  plugin: [ "a" ],         logged: [ "a", PLUGIN ] },
      { enabled: true,  plugin: "a",             logged: [ "a", PLUGIN ] },
      { enabled: false, plugin: undefined,       logged: undefined       },
      { enabled: false, plugin: [ PLUGIN, "a" ], logged: [ "a" ]         }
    ];
    for ( const { enabled, plugin, logged } of PLUGINS ) {
      for ( const [ dryrun, log ] of [[ false, "verbose.ok" ], [ true, "log.ok" ]]) {
        it( `'executeTypeDoc2MD' should log the plugins ${ JSON.stringify( logged )} for ${ JSON.stringify( plugin )} with '${ PLUGIN }: ${ enabled }', if 'dryrun' is ${ dryrun } (#159)`, ( done ) => {
            tasks.getTypeDoc    = async () => typedocstub();
            tasks.readJSON      = () => structuredClone({ out: "out", plugin });
            tasks.createReaders = ( typedoc, plugins ) => { calls.push([ "createReaders", JSON.stringify( plugins )]); return "readers"; };
            tasks.executeTypeDoc2MD( gruntstub(), undefined, { config: "any.json", dryrun, [ PLUGIN ]: enabled })
              .then(() => {
                expect( calls[ 0 ]).to.eql([ log, `Will execute: typedoc with config ${ JSON.stringify({ out: "out", plugin: logged })}` ]);
                expect( calls[ 1 ]).to.eql( dryrun ? undefined : [ "createReaders", JSON.stringify( plugin )]);
                done();
               })
              .catch(( error ) => { done( error ); });
        });
      }
    }
    for ( const [ dryrun, log ] of [[ false, "verbose.ok" ], [ true, "log.ok" ]]) {
      it( `'executeTypeDoc2MD' should neither log '$schema' nor pass it to typedoc, if 'dryrun' is ${ dryrun } (#157)`, ( done ) => {
          tasks.getTypeDoc    = async () => typedocstub();
          tasks.readJSON      = () => ({ $schema: "any", out: "out", name: "any" });
          tasks.createReaders = () => "readers";
          tasks.executeTypeDoc2MD( gruntstub(), undefined, { config: "any.json", dryrun, [ PLUGIN ]: false })
            .then(() => {
              expect( calls[ 0 ]).to.eql([ log, "Will execute: typedoc with config {\"out\":\"out\",\"name\":\"any\"}" ]);
              expect( calls[ 1 ]).to.eql( dryrun ? undefined : [ "bootstrap", { out: "out", name: "any" }, "readers" ]);
              done();
             })
            .catch(( error ) => { done( error ); });
      });
    }
    it( "'executeTypeDoc2MD' should validate, but not call 'generateOutputs', if 'emit' is 'none'; no target is needed (#170)", ( done ) => {
        tasks.getTypeDoc    = async () => typedocstub( "none" );
        tasks.readJSON      = () => ({ emit: "none" });
        tasks.createReaders = () => "readers";
        tasks.executeTypeDoc2MD( gruntstub(), undefined, { config: "any.json", [ PLUGIN ]: true })
          .then(( value ) => {
            expect( value ).to.be( undefined );
            expect( calls.map(([ step ]) => step )).to.eql([ "verbose.ok", "bootstrap", "convert", "validate" ]);
            done();
           })
          .catch(( error ) => { done( error ); });
    });
    for ( const dryrun of [ false, true ]) {
      it( `'executeTypeDoc2MD' should get rejected before typedoc runs, if 'outputs' is empty and 'dryrun' is ${ dryrun } (#170)`, ( done ) => {
          tasks.getTypeDoc    = async () => typedocstub();
          tasks.readJSON      = () => ({ outputs: [ ]});
          tasks.createReaders = () => "readers";
          tasks.executeTypeDoc2MD( gruntstub(), undefined, { config: "any.json", dryrun, [ PLUGIN ]: true })
            .then((       ) => { done( new Error( "Should be rejected!" )); },
                  ( error ) => {
                    expect( error.message ).to.contain( "Missing property 'out' in the typedoc options" );
                    expect( calls ).to.eql([ ]);
                    done();
             })
            .catch(( error ) => { done( error ); });
      });
    }
    it( "'executeTypeDoc2MD' should log the list 'outputs' in a dry run without 'out' (#170)", ( done ) => {
        const obj = { config: "any.json", dryrun: true, [ PLUGIN ]: false };
        tasks.getTypeDoc = async () => typedocstub();
        tasks.readJSON   = () => ({ outputs: [{ name: "json", path: "api.json" }]});
        tasks.executeTypeDoc2MD( gruntstub(), undefined, obj )
          .then(( value ) => {
            expect( value ).to.be( obj );
            expect( calls ).to.eql([[ "log.ok", "Will execute: typedoc with config {\"outputs\":[{\"name\":\"json\",\"path\":\"api.json\"}]}" ]]);
            done();
           })
          .catch(( error ) => { done( error ); });
    });
    [ "getTypeDoc", "readJSON", "createReaders" ].forEach(( name ) => {
      it( `'executeTypeDoc2MD' should get rejected with the error of '${ name }' before typedoc runs`, ( done ) => {
          const expected = new Error( `error of ${ name }` );
          tasks.getTypeDoc = async () => typedocstub();
          tasks.readJSON   = () => ({ out: "out" });
          tasks[ name ]    = () => { throw expected; };
          tasks.executeTypeDoc2MD( gruntstub(), undefined, { config: "any.json", [ PLUGIN ]: true })
            .then((       ) => { done( new Error( "Should be rejected!" )); },
                  ( error ) => {
                    expect( error ).to.be( expected );
                    expect( calls.some(([ step ]) => ( step === "bootstrap" ))).to.be( false );
                    done();
             })
            .catch(( error ) => { done( error ); });
      });
    });
    it( "'runTaskTypeDoc2MD' should call 'executeTypeDoc2MD' with the checked options and resolve with its result", ( done ) => {
        const grunt = gruntstub();
        const task  = { options: () => ({ config: "any.json" })};
        tasks.executeTypeDoc2MD = async ( ...args ) => { calls.push( args ); return "result"; };
        tasks.runTaskTypeDoc2MD( grunt, task )
          .then(( value ) => {
            expect( value ).to.be( "result" );
            expect( calls.length ).to.be( 1 );
            expect( calls[ 0 ][ 0 ]).to.be( grunt );
            expect( calls[ 0 ][ 1 ]).to.be( task  );
            expect( calls[ 0 ][ 2 ]).to.eql({ config: "any.json", dryrun: false, [ PLUGIN ]: true });
            done();
           })
          .catch(( error ) => { done( error ); });
    });

    /** Registers the task with a stub of grunt and returns the registered task function. */
    function registered( grunt ) {
      tasks.registerMultiTaskTypeDoc2MD( grunt );
      const [ step, name, description, taskfunction ] = calls.pop();
      expect( step        ).to.be( "registerMultiTask" );
      expect( name        ).to.be( "typedoc2md" );
      expect( description ).to.be( "Convert typedoc to markdown" );
      return taskfunction;
    }
    it( "the registered task should call 'runTaskTypeDoc2MD' and end successfully when it resolves", ( done ) => {
        const grunt = gruntstub();
        const task  = { async: () => ( ...args ) => {
          try {
            expect( args  ).to.eql([]);
            expect( calls.length   ).to.be( 1 );
            expect( calls[ 0 ][ 0 ]).to.be( grunt );
            expect( calls[ 0 ][ 1 ]).to.be( task  );
            done();
          }
          catch( error ) { done( error ); }
        }};
        tasks.runTaskTypeDoc2MD = async ( ...args ) => { calls.push( args ); };
        registered( grunt ).call( task );
    });
    it( "the registered task should pass the error of 'runTaskTypeDoc2MD' on to Grunt when it rejects (#145)", ( done ) => {
        const expected = new Error( "error of runTaskTypeDoc2MD" );
        const task     = { async: () => ( ...args ) => {
          try {
            expect( args.length ).to.be( 1 );
            expect( args[ 0 ]   ).to.be( expected );
            expect( calls       ).to.eql([]);                     // Grunt reports the error, not the task
            done();
          }
          catch( error ) { done( error ); }
        }};
        tasks.runTaskTypeDoc2MD = async () => { throw expected; };
        registered( gruntstub()).call( task );
    });
  });
});
