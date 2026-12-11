/**
 *  © 2024, slashtasks.org.
 */
const expect    = require( "expect.js"   );

( async function() {
  const constants = require( "./00.00.constants" );
  const env       = await constants.env;

  describe( "03.00.tasks.typedoc2md.spec.js - Testing module 'lib/task/typedoc2md.js'", () => {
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
          const errmsg = "Cannot read properties of undefined (reading 'log')"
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
          expect(() => {  const jsonobj = tasks.readJSON( env.grunt, config )
                          expect( jsonobj ).to.be( undefined );
                          done();
                       }).to.throwException(( error ) => { done( error )})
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
          const errmsg  = "Cannot read properties of undefined (reading 'log')";
          expect(() => { tasks.executeTypeDoc2MD( undefined, undefined, { config, dryrun, "typedoc-plugin-markdown": false })
                              .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                    ( error ) => {
                                      // console.log( error );
                                      expect( error ).to.be.a( TypeError );
                                      expect( error.message === errmsg ).to.be.ok();
                                      done();
                               })
                              .catch(( error ) => { done( error ); });
                       }).not.to.throwException();
      });
      it( "should be callable with parameters 'grunt' and 'obj' {object} and resolve (3)", ( done ) => {
          const config  = false;
          const dryrun  = true;
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, dryrun, "typedoc-plugin-markdown": false })
                              .then((  value ) => { done()})
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      });
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (4)", ( done ) => {
          const config  = false;
          // typedoc words the argument name differently between versions ("paths[0]", "path")
          const errmsg  = /^The ".+" argument must be of type string\. Received undefined$/;
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": false })
                              .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                    ( error ) => {
                                      // console.log( error );
                                      expect( error ).to.be.a( TypeError );
                                      expect( error.message ).to.match( errmsg );
                                      done();
                               })
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      });
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (5)", ( done ) => {
          const config  = ".config/typedoc/typedoc.json";
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": false })
                              .then((  value ) => { done()})
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (6)", ( done ) => {
          const config  = ".config/typedoc/typedoc.json";
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": true })
                              .then((  value ) => { done()})
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (7)", ( done ) => {
          const config  = ".config/typedoc/other.1.typedoc.json";
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": true })
                              .then((  value ) => { done()})
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (8)", ( done ) => {
          const config  = ".config/typedoc/other.1.typedoc.json";
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": false })
                              .then((  value ) => { done()})
                              .catch(( error ) => { done( error )});
                       }).not.to.throwException();
      }).timeout( 40000 );
      it( "should be callable with parameters 'grunt' and 'obj' {object} but get rejected (9)", ( done ) => {
          const config  = ".config/typedoc/other.2.typedoc.json";
          expect(() => { tasks.executeTypeDoc2MD( env.grunt, undefined, { config, "typedoc-plugin-markdown": true })
                              .then((  value ) => { done()})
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
          const errmsg = "The \"path\" argument must be of type string. Received undefined";
          expect(() => { tasks.runTaskTypeDoc2MD( env.grunt, env.task )
                              .then(( value ) => { done( new Error( "Should be rejected!" ))},
                                    ( error ) => {
                                      // console.log( message );
                                      expect( error ).to.be.an( TypeError );
                                      expect( error.message === errmsg ).to.be.ok();
                                      done();
                               })
                              .catch(( error ) => { console.error( error ); done( error ); });
                       }).not.to.throwException();
      }).timeout( 40000 );
    });
    describe( "Testing function 'registerMultiTaskTypeDoc2MD' of module 'typedoc2md'", () => {
      const errmsg      = "Cannot read property 'registerMultiTask' of undefined";
      const errmsg_v_16 = "Cannot read properties of undefined (reading 'registerMultiTask')"
      it( "should not be callable without parameters", () => {
          expect(() => { tasks.registerMultiTaskTypeDoc2MD(); }).to.throwException(( error ) => {
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect(( error.message === errmsg ) || ( error.message === errmsg_v_16 )).to.be.ok();
          });
      });
      it( "should be callable with parameter 'grunt' {grunt}", () => {
          expect(() => { tasks.registerMultiTaskTypeDoc2MD( env.grunt ); }).not.to.throwException();
      });
    });
  });
})();
