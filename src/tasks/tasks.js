/**
 *  src/tasks/tasks.js: grunt-typedoc2md
 *
 *  Public interface: the Grunt entry point, loaded by
 *  `grunt.loadNpmTasks()`. Registers the multi-task typedoc2md.
 *
 *  @module tasks
 *
 *//*
 *  © 2024 - 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

const lib = require( "../lib" );

module.exports = function( grunt ) {
  lib.registerMultiTaskTypeDoc2MD( grunt );
};
