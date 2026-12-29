/**
 *  Plugin for typedoc: logs an error when typedoc validates the project, as a
 *  plugin with a check of its own does (#150).
 *
 *  © 2026, db-developer.
 */
"use strict";

module.exports.load = function load( app ) {
  app.on( "validateProject", () => { app.logger.error( "error of the plugin" ); });
};
