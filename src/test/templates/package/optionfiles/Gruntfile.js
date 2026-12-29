// A project with configuration files that typedoc reads on its own:
// "tsconfig.json", and "typedoc.json" and "package.json", which the tests add
// or extend. The targets take the typedoc options from a separate file
// ("separate", "separatehtml"), from "typedoc.json" itself ("root",
// "roothtml"), or document several packages ("packages", "packageshtml").
"use strict";

const HTML = { "typedoc-plugin-markdown": false };

module.exports = function ( grunt ) {
  grunt.initConfig({
    typedoc2md: {
      separate:     { options: { config: "./separate.json" }},
      separatehtml: { options: { config: "./separate.json", ...HTML }},
      root:         { options: { config: "./typedoc.json"  }},
      roothtml:     { options: { config: "./typedoc.json",  ...HTML }},
      packages:     { options: { config: "./packages.json" }},
      packageshtml: { options: { config: "./packages.json", ...HTML }}
    }
  });

  grunt.loadTasks( "../node_modules/grunt-typedoc2md/tasks" );
};
