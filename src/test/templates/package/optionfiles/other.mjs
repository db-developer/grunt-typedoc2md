// A typedoc plugin that reports that typedoc has loaded it, and that declares
// an option: typedoc reports the option as unknown if the plugin is missing.
export function load( app ) {
  console.log( "The other plugin is loaded." );
  app.options.addDeclaration({ name: "otherOption", help: "Option of the other plugin." });
}
