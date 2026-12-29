
<br><a name="module_grunt-typedoc2md/tasks/typedoc2md"></a>

## grunt-typedoc2md/tasks/typedoc2md
> src/lib/tasks/typedoc2md.js: grunt-typedoc2md
> 
>  Registers the multi-task typedoc2md and runs typedoc.


* [grunt-typedoc2md/tasks/typedoc2md](#module_grunt-typedoc2md/tasks/typedoc2md)
    * [.getTypeDoc([grunt], [pkg])](#module_grunt-typedoc2md/tasks/typedoc2md.getTypeDoc) ⇒ <code>Promise.&lt;Object&gt;</code>
    * [.readJSON(grunt, config)](#module_grunt-typedoc2md/tasks/typedoc2md.readJSON) ⇒ <code>object</code>
    * [.setMarkdownPlugin([config], [enabled])](#module_grunt-typedoc2md/tasks/typedoc2md.setMarkdownPlugin) ⇒ <code>Object</code>
    * [.createReaders(typedoc, [plugins], [enabled])](#module_grunt-typedoc2md/tasks/typedoc2md.createReaders) ⇒ <code>Array.&lt;Object&gt;</code>
    * [.hasTarget([config])](#module_grunt-typedoc2md/tasks/typedoc2md.hasTarget) ⇒ <code>boolean</code>
    * [.executeTypeDoc2MD(grunt, task, obj)](#module_grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD) ⇒ <code>Promise.&lt;(Object\|undefined)&gt;</code>
    * [.runTaskTypeDoc2MD(grunt, task)](#module_grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD) ⇒ <code>Promise.&lt;(Object\|undefined)&gt;</code>
    * [.createTaskFunction(grunt, [run])](#module_grunt-typedoc2md/tasks/typedoc2md.createTaskFunction) ⇒ <code>function</code>
    * [.registerMultiTaskTypeDoc2MD(grunt)](#module_grunt-typedoc2md/tasks/typedoc2md.registerMultiTaskTypeDoc2MD)


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.getTypeDoc"></a>

### grunt-typedoc2md/tasks/typedoc2md.getTypeDoc([grunt], [pkg]) ⇒ <code>Promise.&lt;Object&gt;</code>
> Tries to load typedoc package

**Returns**: <code>Promise.&lt;Object&gt;</code> - resolves with the module typedoc; rejected with
                           the error of `require` if it cannot be loaded.  

| Param | Type | Description |
| --- | --- | --- |
| [grunt] | <code>grunt</code> | logs an error if the package cannot be loaded;                            without it, nothing is logged. |
| [pkg] | <code>string</code> | the name of the package; defaults to `typedoc`. |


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
> 
>  As in typedoc itself, a string is a list with one entry (#154).

**Returns**: <code>Object</code> - the typedoc options passed as 'config' (or the new object)  

| Param | Type | Description |
| --- | --- | --- |
| [config] | <code>Object</code> | typedoc options; changed in place. If it is                              null or undefined, a new object is used. |
| [enabled] | <code>boolean</code> | true adds the markdown plugin (once); any                              other value removes it. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.createReaders"></a>

### grunt-typedoc2md/tasks/typedoc2md.createReaders(typedoc, [plugins], [enabled]) ⇒ <code>Array.&lt;Object&gt;</code>
> Creates the option readers of a typedoc run: the default readers of typedoc
>  and, after them, a reader that decides about the list 'plugin' (#151).
> 
>  typedoc also reads its own configuration files ('typedoc.json',
>  'package.json', 'tsconfig.json'); an option in the file named by the task
>  option 'config' wins over them. typedoc loads the plugins right after its
>  readers, before it sets the options of the task again. The last reader
>  therefore applies this rule to the list 'plugin' in time: it takes
>  'plugins', or else the list typedoc has found, and calls
>  `setMarkdownPlugin` for it. The default readers stay, because typedoc needs
>  the compiler options of 'tsconfig.json'.

**Returns**: <code>Array.&lt;Object&gt;</code> - the readers, for the parameter 'readers' of
                    `bootstrapWithPlugins`  
**Throws**:

- <code>TypeError</code> If `typedoc` is missing.


| Param | Type | Description |
| --- | --- | --- |
| typedoc | <code>Object</code> | the module typedoc, as returned by `getTypeDoc` |
| [plugins] | <code>string</code>, <code>Array.&lt;string&gt;</code> | the list 'plugin' of the file named by                               'config', or a string for a single plugin                               (#154); if null or undefined, the list typedoc                               has found in its own files counts. |
| [enabled] | <code>boolean</code> | true adds the markdown plugin to the list; any                               other value removes it. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.hasTarget"></a>

### grunt-typedoc2md/tasks/typedoc2md.hasTarget([config]) ⇒ <code>boolean</code>
> Checks whether the typedoc options say where typedoc writes its output (#170).
> 
>  Without a target, typedoc uses its default folder './docs' and removes this
>  folder before writing. The order is the one of typedoc: 'out' and the options
>  for a single output ('html', 'json', 'markdown') count before the list
>  'outputs'. An empty path is no target, also if another option names one:
>  typedoc would still use it.

**Returns**: <code>boolean</code> - true, if 'out' has a value; without 'out', if every option
                   for a single output in 'config' has one, or if there is none
                   and 'outputs' is not empty. False if 'config' is null or
                   undefined.  

| Param | Type | Description |
| --- | --- | --- |
| [config] | <code>Object</code> | typedoc options |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD"></a>

### grunt-typedoc2md/tasks/typedoc2md.executeTypeDoc2MD(grunt, task, obj) ⇒ <code>Promise.&lt;(Object\|undefined)&gt;</code>
> Return a promise for executing
> 
>  typedoc writes its default output to 'out': Markdown if the markdown plugin
>  is loaded, else HTML. The options 'outputs', 'html', 'json' and 'markdown'
>  name other outputs. The promise is rejected if the typedoc options name no
>  target (`hasTarget`): typedoc would use its default './docs' and remove this
>  folder before writing.
> 
>  As on its command line, typedoc writes nothing if its option 'emit' is
>  'none' (#170). If the file named by 'config' says so, it needs no target.
> 
>  The key '$schema' of the file named by 'config' is ignored, as typedoc does
>  when it reads a file itself (#157). The other keys reach typedoc as options,
>  so relative paths start at the current working directory, and 'extends' is
>  an unknown option.
> 
>  The typedoc options are logged with the list 'plugin' as `setMarkdownPlugin`
>  changes it (#159). What typedoc finds in its own configuration files is not
>  part of the message: they are read only when typedoc runs.
> 
>  It is also rejected if typedoc has logged an error; warnings do not change
>  the result. typedoc itself only logs its errors, so they are checked after
>  every step. Errors found before the output is written keep the folder 'out'
>  as it is.
> 
>  As on its command line, typedoc runs the checks of its option 'validation'
>  before it writes the output (#150). They report warnings; an error can only
>  come from a typedoc plugin with a check of its own.

**Returns**: <code>Promise.&lt;(Object\|undefined)&gt;</code> - resolves with `obj` in a dry run, else
                             with the result of `generateOutputs` of typedoc, or
                             with undefined if 'emit' is 'none'.  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | the runtime 'instance' of grunt. |
| task | <code>grunt.task</code> | the current task |
| obj | <code>Object</code> | the checked options, as returned by `toArgs`. |


<br><a name="module_grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD"></a>

### grunt-typedoc2md/tasks/typedoc2md.runTaskTypeDoc2MD(grunt, task) ⇒ <code>Promise.&lt;(Object\|undefined)&gt;</code>
> Runs the 'typedoc2md' task: checks the options of `task` with `toArgs` and
>  runs typedoc with them (`executeTypeDoc2MD`). The promise is rejected with
>  the error of either function.

**Returns**: <code>Promise.&lt;(Object\|undefined)&gt;</code> - resolves with the result of
                             `executeTypeDoc2MD`.  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | the runtime 'instance' of grunt. |
| task | <code>grunt.task</code> | the current task |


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
