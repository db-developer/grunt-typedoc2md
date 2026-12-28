// The example of the README, section "usage".
module.exports = function ( grunt, options ) {
  return {
    options: {
      config: "./.config/typedoc/typedoc.json"             // MUST be of JSON format
    },
    always: {
    },
    other: {
      options: {
        config: "./.config/typedoc/other.typedoc.json",    // MUST be of JSON format
        "typedoc-plugin-markdown": false                   // in case you explicitly do not want markdown ;-)
      }
    }
  };
};
