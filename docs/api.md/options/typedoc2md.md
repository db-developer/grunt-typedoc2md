
<br><a name="module_grunt-typedoc2md/options/typedoc2md"></a>

## grunt-typedoc2md/options/typedoc2md
> src/lib/options/typedoc2md.js: grunt-typedoc2md
> 
>  Reads and checks the options of the multi-task typedoc2md.


* [grunt-typedoc2md/options/typedoc2md](#module_grunt-typedoc2md/options/typedoc2md)
    * [.checkBoolean(option, value)](#module_grunt-typedoc2md/options/typedoc2md.checkBoolean) ⇒ <code>boolean</code> \| <code>undefined</code>
    * [.getOptions()](#module_grunt-typedoc2md/options/typedoc2md.getOptions) ⇒ <code>Object</code>
    * [.getConfig(value)](#module_grunt-typedoc2md/options/typedoc2md.getConfig) ⇒ <code>string</code>
    * [.getDryrun([value])](#module_grunt-typedoc2md/options/typedoc2md.getDryrun) ⇒ <code>boolean</code>
    * [.getMarkdown([value])](#module_grunt-typedoc2md/options/typedoc2md.getMarkdown) ⇒ <code>boolean</code>
    * [.getTaskOptions(task)](#module_grunt-typedoc2md/options/typedoc2md.getTaskOptions) ⇒ <code>Object</code>
    * [.toArgs(grunt, task, [options])](#module_grunt-typedoc2md/options/typedoc2md.toArgs) ⇒ <code>Promise.&lt;Object&gt;</code>


<br><a name="module_grunt-typedoc2md/options/typedoc2md.checkBoolean"></a>

### grunt-typedoc2md/options/typedoc2md.checkBoolean(option, value) ⇒ <code>boolean</code> \| <code>undefined</code>
> Checks an option that is either `true` or `false` (#114).

**Returns**: <code>boolean</code> \| <code>undefined</code> - the value; `undefined` if the option is not
                          set (`undefined` or `null`)  
**Throws**:

- <code>TypeError</code> If `value` is anything else.


| Param | Type | Description |
| --- | --- | --- |
| option | <code>string</code> | the name of the option, for the message |
| value | <code>\*</code> | the value of the option |


<br><a name="module_grunt-typedoc2md/options/typedoc2md.getOptions"></a>

### grunt-typedoc2md/options/typedoc2md.getOptions() ⇒ <code>Object</code>
> Defines and returns the set of options that is passed to task 'typedoc2md'.

**Returns**: <code>Object</code> - the default options of the task 'typedoc2md'  

<br><a name="module_grunt-typedoc2md/options/typedoc2md.getConfig"></a>

### grunt-typedoc2md/options/typedoc2md.getConfig(value) ⇒ <code>string</code>
> Checks the option `config` (#113).

**Returns**: <code>string</code> - the path of the JSON file with the typedoc options  
**Throws**:

- <code>Error</code> If the option is not set: `undefined`, `null` or
                         the default `false`.
- <code>TypeError</code> If `value` is any other value that is not a
                         non-empty string.


| Param | Type | Description |
| --- | --- | --- |
| value | <code>string</code> | the value of the option `config` |


<br><a name="module_grunt-typedoc2md/options/typedoc2md.getDryrun"></a>

### grunt-typedoc2md/options/typedoc2md.getDryrun([value]) ⇒ <code>boolean</code>
> Determines whether the task runs as a dry run (#77). The first of
>  these that is set applies:
> 
>  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
>     count as not set, any other value is rejected (#114);
>  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
>     or `""` counts as not set;
>  3. the default `false`.
> 
>  `DRYRUN` is read only if the option is not set.

**Returns**: <code>boolean</code> - `true` for a dry run  
**Throws**:

- <code>TypeError</code> If the option has an invalid value, or if it is not
                       set and `DRYRUN` is neither `"true"`, `"false"`
                       nor `""`.


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>\*</code> | the value of the option `dryrun` |


<br><a name="module_grunt-typedoc2md/options/typedoc2md.getMarkdown"></a>

### grunt-typedoc2md/options/typedoc2md.getMarkdown([value]) ⇒ <code>boolean</code>
> Determines whether typedoc writes Markdown (#114).

**Returns**: <code>boolean</code> - the value, or the default `true` if it is not set  
**Throws**:

- <code>TypeError</code> If `value` is neither `true` nor `false`.


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>\*</code> | the value of the option `typedoc-plugin-markdown`;                        `null` and `undefined` count as not set |


<br><a name="module_grunt-typedoc2md/options/typedoc2md.getTaskOptions"></a>

### grunt-typedoc2md/options/typedoc2md.getTaskOptions(task) ⇒ <code>Object</code>
> Returns grunt task specific options for 'typedoc2md'.
>  Note: 'typedoc2md' default options and configuration
>        options have already been merged!
> 
>  `dryrun` is determined by `getDryrun`: if the option is not set, the
>  environment variable `DRYRUN` decides (#77). `typedoc-plugin-markdown`
>  is determined by `getMarkdown` (#114). Options the task does not know
>  are dropped (#145).

**Returns**: <code>Object</code> - 'typedoc2md' options for grunt task  
**Throws**:

- <code>TypeError</code> If `dryrun`, `DRYRUN` or `typedoc-plugin-markdown`
                       has an invalid value (see `getDryrun`, `getMarkdown`)


| Param | Type |
| --- | --- |
| task | <code>grunt.task</code> | 


<br><a name="module_grunt-typedoc2md/options/typedoc2md.toArgs"></a>

### grunt-typedoc2md/options/typedoc2md.toArgs(grunt, task, [options]) ⇒ <code>Promise.&lt;Object&gt;</code>
> Checks the options of the task 'typedoc2md' and resolves with an object
>  that holds them. Options the task does not know are dropped (#145).
> 
>  The promise is rejected if `grunt` or `task` is missing. It is also rejected
>  if `dryrun` or the environment variable `DRYRUN`
>  has an invalid value (see `getDryrun`), if `config` is missing or invalid
>  (see `getConfig`), or if `typedoc-plugin-markdown` has an invalid value
>  (see `getMarkdown`).

**Returns**: <code>Promise.&lt;Object&gt;</code> - the checked options: `config`, `dryrun` and
                            `typedoc-plugin-markdown`  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> |  |
| task | <code>grunt.task</code> |  |
| [options] | <code>Object</code> | used instead of the options of the task |


<!-- markdownlint-disable-file -->
