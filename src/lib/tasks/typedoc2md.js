/**
 *  src/lib/tasks/typedoc2md.js: grunt-typedoc2md
 *
 *  Registers the multi-task typedoc2md and runs typedoc.
 *
 *  @module grunt-typedoc2md/tasks/typedoc2md
 *
 *//*
 *  © 2024 - 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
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
    ERROR_MSG_MISSING_GRUNT:        "createTaskFunction: missing parameter 'grunt'",
    ERROR_MSG_MISSING_OBJ:          `${ executetypedoc2md }: ${ missingproperty } 'obj'.`,
    ERROR_MSG_MISSING_CONFIG:       `${ executetypedoc2md }: ${ missingproperty } 'obj.config'.`,
    ERROR_MSG_MISSING_OUT:          `${ executetypedoc2md }: ${ missingproperty } 'out' in the typedoc options ('outputs', 'html', 'json' or 'markdown' can replace it).`,
    ERROR_MSG_MISSING_PLUGIN:       `${ executetypedoc2md }: ${ missingproperty } 'obj.typedoc-plugin-markdown'.`,
    ERROR_MSG_TYPEDOC_ERRORS:       `${ executetypedoc2md }: typedoc reported errors.`,
    EMIT:                           "emit",
    NONE:                           "none",
    OUT:                            "out",
    PACKAGE:                        "typedoc",
    PLUGIN:                         "typedoc-plugin-markdown",
    READER:                         "grunt-typedoc2md",
    STRING:                         "string"
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Order of the own option reader. typedoc calls its readers in ascending
 *  order; its default readers use 100, 150 and 200.
 *  @ignore
 */
const _READER_ORDER = 1000;

/**
 *  The typedoc options that name the path of a single output; 'markdown' is an
 *  option of the markdown plugin.
 *  @ignore
 */
const _SINGLE_OUTPUTS = [ "html", "json", "markdown" ];

/**
 *  Tries to load typedoc package
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.getTypeDoc
 *  @param   {grunt}  [grunt] logs an error if the package cannot be loaded;
 *                            without it, nothing is logged.
 *  @param   {string} [pkg]   the name of the package; defaults to `typedoc`.
 *  @returns {Promise<Object>} resolves with the module typedoc; rejected with
 *                            the error of `require` if it cannot be loaded.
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
 *  As in typedoc itself, a string is a list with one entry (#154).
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
  if ( typeof config.plugin === _STRINGS.STRING ) { config.plugin = [ config.plugin ]; }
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
 *  Creates the option readers of a typedoc run: the default readers of typedoc
 *  and, after them, a reader that decides about the list 'plugin' (#151).
 *
 *  typedoc also reads its own configuration files ('typedoc.json',
 *  'package.json', 'tsconfig.json'); an option in the file named by the task
 *  option 'config' wins over them. typedoc loads the plugins right after its
 *  readers, before it sets the options of the task again. The last reader
 *  therefore applies this rule to the list 'plugin' in time: it takes
 *  'plugins', or else the list typedoc has found, and calls
 *  `setMarkdownPlugin` for it. The default readers stay, because typedoc needs
 *  the compiler options of 'tsconfig.json'.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.createReaders
 *  @param  {Object}   typedoc   the module typedoc, as returned by `getTypeDoc`
 *  @param  {string|string[]} [plugins] the list 'plugin' of the file named by
 *                               'config', or a string for a single plugin
 *                               (#154); if null or undefined, the list typedoc
 *                               has found in its own files counts.
 *  @param  {boolean}  [enabled] true adds the markdown plugin to the list; any
 *                               other value removes it.
 *  @return {Object[]} the readers, for the parameter 'readers' of
 *                     `bootstrapWithPlugins`
 *  @throws {TypeError} If `typedoc` is missing.
 */
module.exports.createReaders = function createReaders( typedoc, plugins, enabled ) {
  const read = ( options ) => {
    const plugin = plugins ?? [ ...options.getValue( "plugin" )];
    options.setValue( "plugin", module.exports.setMarkdownPlugin({ plugin }, enabled ).plugin );
  };
  return [ new typedoc.TypeDocReader(),
           new typedoc.PackageJsonReader(),
           new typedoc.TSConfigReader(),
           { name:             _STRINGS.READER,
             order:            _READER_ORDER,
             supportsPackages: false,                   // typedoc loads plugins only once, not per package
             read }];
}

/**
 *  Checks whether the typedoc options say where typedoc writes its output (#170).
 *
 *  Without a target, typedoc uses its default folder './docs' and removes this
 *  folder before writing. The order is the one of typedoc: 'out' and the options
 *  for a single output ('html', 'json', 'markdown') count before the list
 *  'outputs'. An empty path is no target, also if another option names one:
 *  typedoc would still use it.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.hasTarget
 *  @param  {Object}  [config] typedoc options
 *  @return {boolean} true, if 'out' has a value; without 'out', if every option
 *                    for a single output in 'config' has one, or if there is none
 *                    and 'outputs' is not empty. False if 'config' is null or
 *                    undefined.
 */
module.exports.hasTarget = function hasTarget( config ) {
  if ( ! config ) { return false; }
  if ( Object.hasOwn( config, _STRINGS.OUT )) { return Boolean( config.out ); }
  const names = _SINGLE_OUTPUTS.filter(( name ) => Object.hasOwn( config, name ));
  return ( names.length > 0 ) ? names.every(( name ) => Boolean( config[ name ]))
                              : ( config.outputs?.length > 0 );
}

/**
 *  Return a promise for executing
 *
 *  typedoc writes its default output to 'out': Markdown if the markdown plugin
 *  is loaded, else HTML. The options 'outputs', 'html', 'json' and 'markdown'
 *  name other outputs. The promise is rejected if the typedoc options name no
 *  target (`hasTarget`): typedoc would use its default './docs' and remove this
 *  folder before writing.
 *
 *  As on its command line, typedoc writes nothing if its option 'emit' is
 *  'none' (#170). If the file named by 'config' says so, it needs no target.
 *
 *  The key '$schema' of the file named by 'config' is ignored, as typedoc does
 *  when it reads a file itself (#157). The other keys reach typedoc as options,
 *  so relative paths start at the current working directory, and 'extends' is
 *  an unknown option.
 *
 *  The typedoc options are logged with the list 'plugin' as `setMarkdownPlugin`
 *  changes it (#159). What typedoc finds in its own configuration files is not
 *  part of the message: they are read only when typedoc runs.
 *
 *  It is also rejected if typedoc has logged an error; warnings do not change
 *  the result. typedoc itself only logs its errors, so they are checked after
 *  every step. Errors found before the output is written keep the folder 'out'
 *  as it is.
 *
 *  As on its command line, typedoc runs the checks of its option 'validation'
 *  before it writes the output (#150). They report warnings; an error can only
 *  come from a typedoc plugin with a check of its own.
 *
 *  @async
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD
 *  @param  {grunt}       grunt the runtime 'instance' of grunt.
 *  @param  {grunt.task}  task  the current task
 *  @param  {Object}      obj   the checked options, as returned by `toArgs`.
 *  @return {Promise<Object|undefined>} resolves with `obj` in a dry run, else
 *                              with the result of `generateOutputs` of typedoc, or
 *                              with undefined if 'emit' is 'none'.
 */
module.exports.executeTypeDoc2MD = async function executeTypeDoc2MD( grunt, task, obj ) {
  if ( ! obj ) { throw new Error( _STRINGS.ERROR_MSG_MISSING_OBJ ); }
  if (( obj.config === undefined ) || ( obj.config === null )) {
       throw new Error( _STRINGS.ERROR_MSG_MISSING_CONFIG );
  }
  if (( obj[ _STRINGS.PLUGIN ] === undefined ) || ( obj[ _STRINGS.PLUGIN ] === null )) {
       throw new Error( _STRINGS.ERROR_MSG_MISSING_PLUGIN );
  }

  const typedoc = await module.exports.getTypeDoc( grunt );
  const config  = module.exports.readJSON( grunt, obj.config ) || { };
  delete config.$schema;                                // for editors only, no typedoc option

  if (( config.emit !== _STRINGS.NONE ) && ( ! module.exports.hasTarget( config ))) {
       throw new Error( _STRINGS.ERROR_MSG_MISSING_OUT );
  }

  // a copy: a list 'plugin' added to 'config' itself would replace the one of typedoc's own files
  const logged  = module.exports.setMarkdownPlugin( structuredClone( config ), obj[ _STRINGS.PLUGIN ]);
  const logmsg  = `Will execute: typedoc with config ${ JSON.stringify( logged ) }`;

  if ( obj.dryrun === true ) {
       grunt.log.ok( logmsg );
       return obj;
  }
  grunt.verbose.ok( logmsg );

  // typedoc sets 'options' again after its readers; only the last reader decides about 'plugin'
  const { plugin, ...options } = config;
  const readers = module.exports.createReaders( typedoc, plugin, obj[ _STRINGS.PLUGIN ]);
  const app     = await typedoc.Application.bootstrapWithPlugins( options, readers );
  const check   = ( ok ) => {
    if (( ! ok ) || app.logger.hasErrors()) { throw new Error( _STRINGS.ERROR_MSG_TYPEDOC_ERRORS ); }
  };

  check( true );                                        // typedoc options, plugins
  const project = await app.convert();
  check( project );                                     // sources: no project on errors
  app.validate( project );
  check( true );                                        // checks of the option 'validation'
  if ( app.options.getValue( _STRINGS.EMIT ) === _STRINGS.NONE ) { return undefined; }

  const result  = await app.generateOutputs( project );
  check( true );                                        // output
  return result;
}

/**
 *  Runs the 'typedoc2md' task: checks the options of `task` with `toArgs` and
 *  runs typedoc with them (`executeTypeDoc2MD`). The promise is rejected with
 *  the error of either function.
 *
 *  @async
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD
 *  @param  {grunt}       grunt the runtime 'instance' of grunt.
 *  @param  {grunt.task}  task  the current task
 *  @return {Promise<Object|undefined>} resolves with the result of
 *                              `executeTypeDoc2MD`.
 */
module.exports.runTaskTypeDoc2MD = async function runTaskTypeDoc2MD( grunt, task ) {
  const obj = await _m.options.toArgs( grunt, task );
  return module.exports.executeTypeDoc2MD( grunt, task, obj );
}

/**
 *  Creates the function Grunt calls when the 'typedoc2md' task runs.
 *
 *  Grunt ignores a Promise returned by a task function. The created
 *  function therefore marks itself as asynchronous with `this.async()`
 *  and finishes the task only after `run` has settled: with `done()` if
 *  it resolves, with `done( error )` if it rejects or throws. Grunt then
 *  reports the message of the error and, with `--stack`, its stack trace
 *  (#145). A value that is no Error is wrapped in one, because Grunt would
 *  take e.g. `done( undefined )` for a success.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.createTaskFunction
 *  @param  {grunt}    grunt the runtime 'instance' of grunt, passed to `run`.
 *  @param  {Function} [run] runs the task and returns a Promise; defaults to
 *                           `runTaskTypeDoc2MD`.
 *  @return {Function} the task function; Grunt calls it with the task as `this`.
 *  @throws {TypeError} If `grunt` is missing.
 */
module.exports.createTaskFunction = function createTaskFunction( grunt, run ) {
  if ( ! grunt ) { throw new TypeError( _STRINGS.ERROR_MSG_MISSING_GRUNT ); }
  return function taskFunction() {
    const task   = this;
    const done   = task.async();
    const runner = run ?? module.exports.runTaskTypeDoc2MD;
    Promise.resolve().then(() => runner( grunt, task ))
                     .then((       ) => { done(); },
                           ( error ) => { done( error instanceof Error ? error : new Error( String( error ))); });
  };
}

/**
 *  Registers the 'typedoc2md' multitask. The task function comes from
 *  `createTaskFunction`.
 *
 *  @function module:grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD
 *  @param  {grunt} grunt
 */
module.exports.registerMultiTaskTypeDoc2MD = function registerMultiTaskTypeDoc2MD( grunt ) {
  grunt.registerMultiTask( _m.const.TASKNAME_TYPEDOC2MD, _m.const.TASKDESCRIPTION_TYPEDOC2MD,
                           module.exports.createTaskFunction( grunt ));
}
