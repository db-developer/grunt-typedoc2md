/**
 *	options/typedoc2md.js: grunt-typedoc2md
 *
 *  @module grunt-typedoc2md/options/typedoc2md
 *
 *//*
 *  © 2024, slashlib.org.
 *
 *  typedoc2md.js  is  distributed  WITHOUT ANY  WARRANTY; without  even the
 *  implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 *
 */
"use strict";

const util = require( "node:util" );

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  const toargs    = "toArgs";
  const errormsg  = `typedoc2md.js - Function '${ toargs }': missing parameter`;

  return {    
    DRYRUN:                           "dryrun",
    ERROR_MSG_INVALID_BOOLEAN:        "expected true or false, got",
    ERROR_MSG_INVALID_CONFIG:         "Invalid value for option 'config': expected a non-empty string, got",
    ERROR_MSG_INVALID_DRYRUN_ENV:     "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got",
    ERROR_MSG_MISSING_CONFIG:         "Missing option 'config': expected the path of a JSON file with typedoc options.",
    ERROR_MSG_MISSING_GRUNT:          `${ errormsg } 'grunt'.`,
    ERROR_MSG_MISSING_OPTIONS:        `${ errormsg } 'options'.`,
    ERROR_MSG_MISSING_TASK:           `${ errormsg } 'task'.`,
    GETCONFIG:                        "getConfig",
    GETDRYRUN:                        "getDryrun",
    GETMARKDOWN:                      "getMarkdown",
    GETOPTIONS:                       "getOptions",
    GETTASKOPTIONS:                   "getTaskOptions",
    PLUGIN:                           "typedoc-plugin-markdown",
    TOARGS:                           `${ toargs }`
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Values of the environment variable `DRYRUN` and their meaning (#77).
 *  @ignore
 */
const _DRYRUN_ENV = { "true": true, "false": false };

/**
 *  Checks an option that is either `true` or `false` (#114).
 *
 *  @param  {string} option  the name of the option, for the message
 *  @param  {*}      value   the value of the option
 *  @return {boolean|undefined} the value; `undefined` if the option is not
 *                           set (`undefined` or `null`)
 *  @throws {TypeError}      If `value` is anything else.
 *  @ignore
 */
function _checkBoolean( option, value ) {
  if (( value === undefined ) || ( value === null )) { return undefined; }
  if ( typeof value !== "boolean" ) {
       throw new TypeError( `Invalid value for option '${ option }': ${ _STRINGS.ERROR_MSG_INVALID_BOOLEAN } ${ util.inspect( value )}` );
  }
  return value;
}

/**
 *  Defines and returns the set of options that is passed to task 'typedoc2md'.
 *
 *  @return {Object}  check_outdated default options
 */
function getOptions() {
  return {
    config:                     false,  // typedoc configuration file
    dryrun:                     false,  // dry run - do nothing just print cmd line
    "typedoc-plugin-markdown":  true    // switch markdown plugin on/off
  };
}

/**
 *  Checks the option `config` (#113).
 *
 *  @param  {string} value  the value of the option `config`
 *  @return {string}        the path of the JSON file with the typedoc options
 *  @throws {Error}         If the option is not set: `undefined`, `null` or
 *                          the default `false`.
 *  @throws {TypeError}     If `value` is any other value that is not a
 *                          non-empty string.
 */
function getConfig( value ) {
  if (( value === undefined ) || ( value === null ) || ( value === false )) {
       throw new Error( _STRINGS.ERROR_MSG_MISSING_CONFIG );
  }
  if (( typeof value !== "string" ) || ( value === "" )) {
       throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_CONFIG } ${ util.inspect( value )}` );
  }
  return value;
}

/**
 *  Determines whether the task runs as a dry run (#77). The first of
 *  these that is set applies:
 *
 *  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
 *     count as not set, any other value is rejected (#114);
 *  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
 *     or `""` counts as not set;
 *  3. the default `false`.
 *
 *  `DRYRUN` is read only if the option is not set.
 *
 *  @param  {*} [value]   the value of the option `dryrun`
 *  @return {boolean}     `true` for a dry run
 *  @throws {TypeError}   If the option has an invalid value, or if it is not
 *                        set and `DRYRUN` is neither `"true"`, `"false"`
 *                        nor `""`.
 */
function getDryrun( value ) {
  const option = _checkBoolean( _STRINGS.DRYRUN, value );
  if ( option !== undefined ) { return option; }

  const env = process.env.DRYRUN;
  if (( env === undefined ) || ( env === "" )) { return getOptions().dryrun; }
  if ( ! Object.hasOwn( _DRYRUN_ENV, env )) {
       throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_DRYRUN_ENV } ${ util.inspect( env )}` );
  }
  return _DRYRUN_ENV[ env ];
}

/**
 *  Determines whether typedoc writes Markdown (#114).
 *
 *  @param  {*} [value]   the value of the option `typedoc-plugin-markdown`;
 *                        `null` and `undefined` count as not set
 *  @return {boolean}     the value, or the default `true` if it is not set
 *  @throws {TypeError}   If `value` is neither `true` nor `false`.
 */
function getMarkdown( value ) {
  return _checkBoolean( _STRINGS.PLUGIN, value ) ?? getOptions()[ _STRINGS.PLUGIN ];
}

/**
 *  Returns grunt task specific options for 'typedoc2md'.
 *  Note: 'typedoc2md' default options and configuration
 *        options have already been merged!
 *
 *  `dryrun` is determined by `getDryrun`: if the option is not set, the
 *  environment variable `DRYRUN` decides (#77). `typedoc-plugin-markdown`
 *  is determined by `getMarkdown` (#114).
 *
 *  @param  {grunt.task}  task
 *
 *  @return {Object}      'typedoc2md' options for grunt task
 *  @throws {TypeError}   If `dryrun`, `DRYRUN` or `typedoc-plugin-markdown`
 *                        has an invalid value (see `getDryrun`, `getMarkdown`)
 */
function getTaskOptions( task ) {
  const  taskopts = task.options();
  // checked before the copy: JSON drops functions and turns NaN into null
  const  checked  = { dryrun:              getDryrun(   taskopts.dryrun ),
                      [ _STRINGS.PLUGIN ]: getMarkdown( taskopts[ _STRINGS.PLUGIN ])};
  const  dfltopts = JSON.parse( JSON.stringify( getOptions()));
  const  options  = JSON.parse( JSON.stringify( taskopts ));
  return Object.assign( dfltopts, options, checked );
}

/**
 *  Convert grunt task specific options for 'typedoc2md' to an 
 *  array of arguments, which will be used for calling typedoc.
 *  The promise is rejected if `dryrun` or the environment variable `DRYRUN`
 *  has an invalid value (see `getDryrun`), if `config` is missing or invalid
 *  (see `getConfig`), or if `typedoc-plugin-markdown` has an invalid value
 *  (see `getMarkdown`).
 *
 *  @param  {grunt}                   grunt
 *  @param  {grunt.task}              task
 *  @param  {Object}                  [options] used instead of the options of the task
 *  @return {Promise<Array<Object>>}  { args, opts }
 */
function toArgs( grunt, task, options ) {
  return new Promise(( resolve, reject ) => {
    if (( grunt === null ) || ( grunt === undefined )) {
          return reject( new Error( _STRINGS.ERROR_MSG_MISSING_GRUNT ));
    }
    else  if (( task === null ) || ( task === undefined )) {
          return reject( new Error( _STRINGS.ERROR_MSG_MISSING_TASK ));
    }
    else {
          options = options || getTaskOptions( task );
          /* istanbul ignore if */
          if (( options === null ) || ( options === undefined )) {
                return reject( new Error( _STRINGS.ERROR_MSG_MISSING_OPTIONS ));
          }
    }
    try {
          resolve({ ...options,
                    dryrun:              getDryrun(   options.dryrun ),
                    config:              getConfig(   options.config ),
                    [ _STRINGS.PLUGIN ]: getMarkdown( options[ _STRINGS.PLUGIN ])
          });
    }
    catch( error ) { reject( error ); }
  });
}

// Module exports:
Object.defineProperty( module.exports, _STRINGS.GETCONFIG,      {
  value:    getConfig,
  writable: false, enumerable: true, configurable: false });
Object.defineProperty( module.exports, _STRINGS.GETDRYRUN,      {
  value:    getDryrun,
  writable: false, enumerable: true, configurable: false });
Object.defineProperty( module.exports, _STRINGS.GETMARKDOWN,    {
  value:    getMarkdown,
  writable: false, enumerable: true, configurable: false });
Object.defineProperty( module.exports, _STRINGS.GETOPTIONS,     {
  value:    getOptions,
  writable: false, enumerable: true, configurable: false });
Object.defineProperty( module.exports, _STRINGS.GETTASKOPTIONS, {
  value:    getTaskOptions,
  writable: false, enumerable: true, configurable: false });
Object.defineProperty( module.exports, _STRINGS.TOARGS,         {
  value:    toArgs,
  writable: false, enumerable: true, configurable: false });
