/**
 *  src/lib/options/typedoc2md.js: grunt-typedoc2md
 *
 *  Reads and checks the options of the multi-task typedoc2md.
 *
 *  @module grunt-typedoc2md/options/typedoc2md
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

const util = require( "node:util" );

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  const errormsg  = `typedoc2md.js - Function 'toArgs': missing parameter`;

  return {    
    DRYRUN:                           "dryrun",
    ERROR_MSG_INVALID_BOOLEAN:        "expected true or false, got",
    ERROR_MSG_INVALID_CONFIG:         "Invalid value for option 'config': expected a non-empty string, got",
    ERROR_MSG_INVALID_DRYRUN_ENV:     "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got",
    ERROR_MSG_MISSING_CONFIG:         "Missing option 'config': expected the path of a JSON file with typedoc options.",
    ERROR_MSG_MISSING_GRUNT:          `${ errormsg } 'grunt'.`,
    ERROR_MSG_MISSING_TASK:           `${ errormsg } 'task'.`,
    PLUGIN:                           "typedoc-plugin-markdown"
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
 *  @function module:grunt-typedoc2md/options/typedoc2md.checkBoolean
 *  @param  {string} option  the name of the option, for the message
 *  @param  {*}      value   the value of the option
 *  @return {boolean|undefined} the value; `undefined` if the option is not
 *                           set (`undefined` or `null`)
 *  @throws {TypeError}      If `value` is anything else.
 */
module.exports.checkBoolean = function checkBoolean( option, value ) {
  if (( value === undefined ) || ( value === null )) { return undefined; }
  if ( typeof value !== "boolean" ) {
       throw new TypeError( `Invalid value for option '${ option }': ${ _STRINGS.ERROR_MSG_INVALID_BOOLEAN } ${ util.inspect( value )}` );
  }
  return value;
}

/**
 *  Defines and returns the set of options that is passed to task 'typedoc2md'.
 *
 *  @function module:grunt-typedoc2md/options/typedoc2md.getOptions
 *  @return {Object}  the default options of the task 'typedoc2md'
 */
module.exports.getOptions = function getOptions() {
  return {
    config:                     false,  // typedoc configuration file
    dryrun:                     false,  // dry run: only log the typedoc options
    "typedoc-plugin-markdown":  true    // switch markdown plugin on/off
  };
}

/**
 *  Checks the option `config` (#113).
 *
 *  @function module:grunt-typedoc2md/options/typedoc2md.getConfig
 *  @param  {string} value  the value of the option `config`
 *  @return {string}        the path of the JSON file with the typedoc options
 *  @throws {Error}         If the option is not set: `undefined`, `null` or
 *                          the default `false`.
 *  @throws {TypeError}     If `value` is any other value that is not a
 *                          non-empty string.
 */
module.exports.getConfig = function getConfig( value ) {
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
 *  @function module:grunt-typedoc2md/options/typedoc2md.getDryrun
 *  @param  {*} [value]   the value of the option `dryrun`
 *  @return {boolean}     `true` for a dry run
 *  @throws {TypeError}   If the option has an invalid value, or if it is not
 *                        set and `DRYRUN` is neither `"true"`, `"false"`
 *                        nor `""`.
 */
module.exports.getDryrun = function getDryrun( value ) {
  const option = module.exports.checkBoolean( _STRINGS.DRYRUN, value );
  if ( option !== undefined ) { return option; }

  const env = process.env.DRYRUN;
  if (( env === undefined ) || ( env === "" )) { return module.exports.getOptions().dryrun; }
  if ( ! Object.hasOwn( _DRYRUN_ENV, env )) {
       throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_DRYRUN_ENV } ${ util.inspect( env )}` );
  }
  return _DRYRUN_ENV[ env ];
}

/**
 *  Determines whether typedoc writes Markdown (#114).
 *
 *  @function module:grunt-typedoc2md/options/typedoc2md.getMarkdown
 *  @param  {*} [value]   the value of the option `typedoc-plugin-markdown`;
 *                        `null` and `undefined` count as not set
 *  @return {boolean}     the value, or the default `true` if it is not set
 *  @throws {TypeError}   If `value` is neither `true` nor `false`.
 */
module.exports.getMarkdown = function getMarkdown( value ) {
  return module.exports.checkBoolean( _STRINGS.PLUGIN, value ) ?? module.exports.getOptions()[ _STRINGS.PLUGIN ];
}

/**
 *  Returns grunt task specific options for 'typedoc2md'.
 *  Note: 'typedoc2md' default options and configuration
 *        options have already been merged!
 *
 *  `dryrun` is determined by `getDryrun`: if the option is not set, the
 *  environment variable `DRYRUN` decides (#77). `typedoc-plugin-markdown`
 *  is determined by `getMarkdown` (#114). Options the task does not know
 *  are dropped (#145).
 *
 *  @function module:grunt-typedoc2md/options/typedoc2md.getTaskOptions
 *  @param  {grunt.task}  task
 *
 *  @return {Object}      'typedoc2md' options for grunt task
 *  @throws {TypeError}   If `dryrun`, `DRYRUN` or `typedoc-plugin-markdown`
 *                        has an invalid value (see `getDryrun`, `getMarkdown`)
 */
module.exports.getTaskOptions = function getTaskOptions( task ) {
  const  taskopts = task.options();
  // checked before the copy: JSON drops functions and turns NaN into null
  const  checked  = { dryrun:              module.exports.getDryrun(   taskopts.dryrun ),
                      [ _STRINGS.PLUGIN ]: module.exports.getMarkdown( taskopts[ _STRINGS.PLUGIN ])};
  const  dfltopts = JSON.parse( JSON.stringify( module.exports.getOptions()));
  const  known    = Object.entries( taskopts ).filter(([ name ]) => Object.hasOwn( dfltopts, name ));
  const  options  = JSON.parse( JSON.stringify( Object.fromEntries( known )));
  return Object.assign( dfltopts, options, checked );
}

/**
 *  Checks the options of the task 'typedoc2md' and resolves with an object
 *  that holds them. Options the task does not know are dropped (#145).
 *
 *  The promise is rejected if `grunt` or `task` is missing. It is also rejected
 *  if `dryrun` or the environment variable `DRYRUN`
 *  has an invalid value (see `getDryrun`), if `config` is missing or invalid
 *  (see `getConfig`), or if `typedoc-plugin-markdown` has an invalid value
 *  (see `getMarkdown`).
 *
 *  @async
 *  @function module:grunt-typedoc2md/options/typedoc2md.toArgs
 *  @param  {grunt}            grunt
 *  @param  {grunt.task}       task
 *  @param  {Object}           [options] used instead of the options of the task
 *  @return {Promise<Object>}  the checked options: `config`, `dryrun` and
 *                             `typedoc-plugin-markdown`
 */
module.exports.toArgs = async function toArgs( grunt, task, options ) {
  if (( grunt === null ) || ( grunt === undefined )) { throw new Error( _STRINGS.ERROR_MSG_MISSING_GRUNT ); }
  if (( task  === null ) || ( task  === undefined )) { throw new Error( _STRINGS.ERROR_MSG_MISSING_TASK  ); }

  options = options || module.exports.getTaskOptions( task );
  return { dryrun:              module.exports.getDryrun(   options.dryrun ),
           config:              module.exports.getConfig(   options.config ),
           [ _STRINGS.PLUGIN ]: module.exports.getMarkdown( options[ _STRINGS.PLUGIN ])
  };
}
