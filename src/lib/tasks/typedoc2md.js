/**
 *	tasks/typedoc2md.js: grunt-typedoc2md
 *
 *  @module grunt-typedoc2md/tasks/typedoc2md
 *
 *//*
 *  © 2024, slashlib.org.
 *
 *  tasks/typedoc2md.js is distributed WITHOUT ANY WARRANTY; without even the
 *  implied warranty of MERCHANTABILITY  or FITNESS FOR A PARTICULAR PURPOSE.
 *
 */
"use strict";

/**
 *  Module table
 *  @ignore
 */
const _m = {
  const:            require( "../constants" ),
  options:          require( "../options"   )
};

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  const executetypedoc2md = "executeTypeDoc2MD";
  const missingproperty   = "Missing property";

  return {
    ERROR_MSG_MISSING_OBJ:          `${ executetypedoc2md }: ${ missingproperty } 'obj'.`,
    ERROR_MSG_MISSING_CONFIG:       `${ executetypedoc2md }: ${ missingproperty } 'obj.config'.`,
    ERROR_MSG_MISSING_OUT:          `${ executetypedoc2md }: ${ missingproperty } 'out' in the typedoc options.`,
    ERROR_MSG_MISSING_PLUGIN:       `${ executetypedoc2md }: ${ missingproperty } 'obj.typedoc-plugin-markdown'.`,
    ERROR_MSG_TYPEDOC_ERRORS:       `${ executetypedoc2md }: typedoc reported errors.`,
    PACKAGE:                        "typedoc",
    PLUGIN:                         "typedoc-plugin-markdown",
    STRING:                         "string"
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Tries to load typedoc package
 * 
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.getTypeDoc
 *  @returns module typedoc
 */
module.exports.getTypeDoc = function getTypeDoc( grunt, pkg = _STRINGS.PACKAGE ) {
  try { return Promise.resolve( require( pkg ))}
  catch( e ) {
    if ( grunt ) { grunt.log.error( `missing dependency '${ pkg }'`, e )}
    return Promise.reject( e );
  }
}

/**
 *  Reads a typedoc config file (must be json format)
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.readJSON
 *  @param   {grunt}  grunt
 *  @param   {string} config path of the file
 *  @returns {object} the typedoc options, or undefined if 'config' is no string
 *  @throws  {Error}  If the file cannot be read (#113); 'cause' is the error of grunt.
 */
module.exports.readJSON = function readJSON( grunt, config ) {
  if (( config !== false ) && ((( typeof config === _STRINGS.STRING ) || ( config instanceof String )))) {
        try { return grunt.file.readJSON( config )}
        catch( cause ) { throw new Error( `error reading config '${ config }': ${ cause.message }`, { cause })}
  }
  else return undefined;
}

/**
 *  Adds 'typedoc-plugin-markdown' to or removes it from the list 'plugin'
 *  of the typedoc options. Other plugins in the list are kept.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.setMarkdownPlugin
 *  @param  {Object}  [config]  typedoc options; changed in place. If it is
 *                              null or undefined, a new object is used.
 *  @param  {boolean} [enabled] true adds the markdown plugin (once); any
 *                              other value removes it.
 *  @return {Object}  the typedoc options passed as 'config' (or the new object)
 */
module.exports.setMarkdownPlugin = function setMarkdownPlugin( config, enabled ) {
  config = config || { };
  if ( enabled === true ) {
       if ( Array.isArray( config.plugin )) {
            if ( ! config.plugin.includes( _STRINGS.PLUGIN )) {
                 config.plugin.push( _STRINGS.PLUGIN );
            }
       }
       else config.plugin = [ _STRINGS.PLUGIN ];
  }
  else if ( Array.isArray( config.plugin )) {
       const index = config.plugin.indexOf( _STRINGS.PLUGIN );
       if ( index >= 0 ) { config.plugin.splice( index, 1 )}
  }
  return config;
}

/**
 *  Return a promise for executing
 *
 *  typedoc writes its default output: Markdown if the markdown plugin is
 *  loaded, else HTML. The promise is rejected if the typedoc options do not
 *  name the folder 'out': typedoc would use its default './docs' and remove
 *  this folder before writing.
 *
 *  It is also rejected if typedoc has logged an error; warnings do not change
 *  the result. typedoc itself only logs its errors, so they are checked after
 *  every step. Errors found before the output is written keep the folder 'out'
 *  as it is.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD
 *  @param  {grunt}       grunt the runtime 'instance' of grunt.
 *  @param  {grunt.task}  task  the current task
 *  @param  {Object}      obj   wrapper for options and arguments.
 */
module.exports.executeTypeDoc2MD = function executeTypeDoc2MD( grunt, task, obj ) {
  return new Promise(( resolve, reject ) => {
    try {
      if ( ! obj ) {
           throw new Error( _STRINGS.ERROR_MSG_MISSING_OBJ );
      }
      else if (( obj?.config === undefined ) || ( obj?.config === null )) {
           throw new Error( _STRINGS.ERROR_MSG_MISSING_CONFIG );
      }
      else if (( obj[ _STRINGS.PLUGIN ] === undefined ) || ( obj[ _STRINGS.PLUGIN ] === null )) {
           throw new Error( _STRINGS.ERROR_MSG_MISSING_PLUGIN );
      }
      else module.exports.getTypeDoc( grunt ).then(( typedoc ) => {
        const config  = module.exports.readJSON( grunt, obj?.config ) || { };
        const logmsg = `Will execute: typedoc with config ${ JSON.stringify( config ) }`;

        if ( ! config.out ) { throw new Error( _STRINGS.ERROR_MSG_MISSING_OUT )}

        if ( obj?.dryrun === true ) {
            grunt.log.ok( logmsg );
            return resolve( obj );
        }
        else grunt.verbose.ok( logmsg );

        module.exports.setMarkdownPlugin( config, obj[ _STRINGS.PLUGIN ]);

        return typedoc.Application.bootstrapWithPlugins( config ).then(( app ) => {
          const check = ( ok ) => {
            if (( ! ok ) || app.logger.hasErrors()) { throw new Error( _STRINGS.ERROR_MSG_TYPEDOC_ERRORS )}
          };

          check( true );                                        // typedoc options, plugins
          return app.convert().then(( project ) => {
            check( project );                                   // sources: no project on errors
            return app.generateOutputs( project );
          }).then(( result ) => { check( true ); return result });  // output
        }).then(( obj ) => { resolve( obj )});
      }).catch(( error ) => { reject( error )}); 
    }
    catch( error ) { reject( error )}
  });
}

/**
 *  Run the 'typedoc2md' task.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD
 *  @return {Promise} ... required by callee to terminate async call (on "then")
 */
module.exports.runTaskTypeDoc2MD = function runTaskTypeDoc2MD( grunt, task ) {
  let    promise = _m.options.toArgs( grunt, task ); // prepare args for test runs ...
         promise = promise.then(( obj ) => { return module.exports.executeTypeDoc2MD( grunt, task, obj )});
  return promise;
}

/**
 *  Registers the 'typedoc2md' multitask.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD
 *  @param  {grunt} grunt
 */
module.exports.registerMultiTaskTypeDoc2MD = function registerMultiTaskTypeDoc2MD( grunt ) {
  grunt.registerMultiTask( _m.const.TASKNAME_TYPEDOC2MD, _m.const.TASKDESCRIPTION_TYPEDOC2MD,
    function () {
      const task = this;
      const done = task.async();
      module.exports.runTaskTypeDoc2MD( grunt, task ).then((       ) => { done()},
                                                           ( error ) => { grunt.log.error( error ); done( false )});
  });
}
