/**
 *  src/lib/options/index.js: grunt-typedoc2md
 *
 *  Interface of the options modules.
 *
 *  @module grunt-typedoc2md/options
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
const _m = { typedoc2md: require( "./typedoc2md" )};

// Module exports:
/**
 *  Checks the options of the task 'typedoc2md' and resolves with them.
 *
 *  @see    Function [toArgs]{@link module:grunt-typedoc2md/options/typedoc2md.toArgs}
 *          published by module typedoc2md for a detailed function description.
 *
 *  @function module:grunt-typedoc2md/options.toArgs
 *  @param  {grunt}            grunt
 *  @param  {grunt.task}       task
 *  @param  {Object}           [options] used instead of the options of the task
 *  @return {Promise<Object>}  the checked options: `config`, `dryrun` and
 *                             `typedoc-plugin-markdown`
 */
module.exports.toArgs = _m.typedoc2md.toArgs;
