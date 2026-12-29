/**
 *  src/lib/tasks/index.js: grunt-typedoc2md
 *
 *  Interface of the tasks modules.
 *
 *  @module grunt-typedoc2md/tasks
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
const _m = { typedoc2md:  require( "./typedoc2md" )};

// Module exports:
/**
 *  Register a multitask for typedoc2md.
 *
 *  @see    Function [registerMultiTaskTypeDoc2MD]{@link module:grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD}
 *          published by module typedoc2md for a detailed function description.
 *
 *  @function module:grunt-typedoc2md/tasks.registerMultiTaskTypeDoc2MD
 *  @param  {grunt} grunt
 */
module.exports.registerMultiTaskTypeDoc2MD = _m.typedoc2md.registerMultiTaskTypeDoc2MD;
module.exports.runTaskTypeDoc2MD = _m.typedoc2md.runTaskTypeDoc2MD;
