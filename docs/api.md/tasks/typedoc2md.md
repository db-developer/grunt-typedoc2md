
<br><a name="module_grunt-typedoc2md/tasks/typedoc2md"></a>

## grunt-typedoc2md/tasks/typedoc2md
> tasks/typedoc2md.js: grunt-typedoc2md


* [grunt-typedoc2md/tasks/typedoc2md](#module_grunt-typedoc2md/tasks/typedoc2md)
    * [.getTypeDoc()](#module_grunt-typedoc2md/tasks/typedoc2md.getTypeDoc) ⇒
    * [.readJSON(grunt, config)](#module_grunt-typedoc2md/tasks/typedoc2md.readJSON) ⇒ <code>object</code>
    * [.setMarkdownPlugin([config], [enabled])](#module_grunt-typedoc2md/tasks/typedoc2md.setMarkdownPlugin) ⇒ <code>Object</code>
    * [.executeTypeDoc2MD(grunt, task, obj)](#module_grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD)
    * [.runTaskTypeDoc2MD()](#module_grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD) ⇒ <code>Promise</code>
    * [.createTaskFunction(grunt, [run])](#module_grunt-typedoc2md/tasks/typedoc2md.createTaskFunction) ⇒ <code>function</code>
    * [.registerMultiTaskTypeDoc2MD(grunt)](#module_grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD)


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.getTypeDoc"></a>

### grunt-typedoc2md/tasks/typedoc2md.getTypeDoc() ⇒
> Tries to load typedoc package

**Returns**: module typedoc  

<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.readJSON"></a>

### grunt-typedoc2md/tasks/typedoc2md.readJSON(grunt, config) ⇒ <code>object</code>
> Reads a typedoc config file (must be json format)

**Returns**: <code>object</code> - the typedoc options, or undefined if 'config' is no string  
**Throws**:

- <code>Error</code> If the file cannot be read (#113); 'cause' is the error of grunt.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> |  |
| config | <code>string</code> | path of the file |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.setMarkdownPlugin"></a>

### grunt-typedoc2md/tasks/typedoc2md.setMarkdownPlugin([config], [enabled]) ⇒ <code>Object</code>
> Adds 'typedoc-plugin-markdown' to or removes it from the list 'plugin'
>  of the typedoc options. Other plugins in the list are kept.

**Returns**: <code>Object</code> - the typedoc options passed as 'config' (or the new object)  

| Param | Type | Description |
| --- | --- | --- |
| [config] | <code>Object</code> | typedoc options; changed in place. If it is                              null or undefined, a new object is used. |
| [enabled] | <code>boolean</code> | true adds the markdown plugin (once); any                              other value removes it. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD"></a>

### grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD(grunt, task, obj)
> Return a promise for executing
> 
>  typedoc writes its default output: Markdown if the markdown plugin is
>  loaded, else HTML. The promise is rejected if the typedoc options do not
>  name the folder 'out': typedoc would use its default './docs' and remove
>  this folder before writing.
> 
>  It is also rejected if typedoc has logged an error; warnings do not change
>  the result. typedoc itself only logs its errors, so they are checked after
>  every step. Errors found before the output is written keep the folder 'out'
>  as it is.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | the runtime 'instance' of grunt. |
| task | <code>grunt.task</code> | the current task |
| obj | <code>Object</code> | wrapper for options and arguments. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD"></a>

### grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD() ⇒ <code>Promise</code>
> Run the 'typedoc2md' task.

**Returns**: <code>Promise</code> - ... required by callee to terminate async call (on "then")  

<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.createTaskFunction"></a>

### grunt-typedoc2md/tasks/typedoc2md.createTaskFunction(grunt, [run]) ⇒ <code>function</code>
> Creates the function Grunt calls when the 'typedoc2md' task runs.
> 
>  Grunt ignores a Promise returned by a task function. The created
>  function therefore marks itself as asynchronous with `this.async()`
>  and finishes the task only after `run` has settled: with `done()` if
>  it resolves, with `done( error )` if it rejects or throws. Grunt then
>  reports the message of the error and, with `--stack`, its stack trace
>  (#145). A value that is no Error is wrapped in one, because Grunt would
>  take e.g. `done( undefined )` for a success.

**Returns**: <code>function</code> - the task function; Grunt calls it with the task as `this`.  
**Throws**:

- <code>TypeError</code> If `grunt` is missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | the runtime 'instance' of grunt, passed to `run`. |
| [run] | <code>function</code> | runs the task and returns a Promise; defaults to                           `runTaskTypeDoc2MD`. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD"></a>

### grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD(grunt)
> Registers the 'typedoc2md' multitask. The task function comes from
>  `createTaskFunction`.


| Param | Type |
| --- | --- |
| grunt | <code>grunt</code> | 


<!-- markdownlint-disable-file -->
