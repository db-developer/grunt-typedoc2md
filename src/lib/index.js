/**
 *  src/lib/index.js: grunt-typedoc2md
 *
 *  Package interface of grunt-typedoc2md<br />
 *  All static members of this module are available for 3rd party access.
 *
 *  @module grunt-typedoc2md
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
  tasks:    require( "./tasks" )
}

// Module exports:
/**
 *  Register a multitask for typedoc2md.
 *
 *  @see    Function [registerMultiTaskTypeDoc2MD]{@link module:grunt-typedoc2md/tasks.registerMultiTaskTypeDoc2MD}
 *          published by module tasks for a detailed function description.
 *
 *  @function module:grunt-typedoc2md.registerMultiTaskTypeDoc2MD
 *  @param  {grunt} grunt
 */
module.exports.registerMultiTaskTypeDoc2MD = _m.tasks.registerMultiTaskTypeDoc2MD;
