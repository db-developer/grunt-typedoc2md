/**
 *  Plugin for typedoc: logs a warning when typedoc loads it, so that a test can
 *  tell whether it was loaded (#154).
 *
 *  © 2026, db-developer.
 */
"use strict";

module.exports.load = function load( app ) {
  app.logger.warn( "plugin.js is loaded" );
};
