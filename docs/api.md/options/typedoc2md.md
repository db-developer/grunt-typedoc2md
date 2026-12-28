
<br><a name="module_grunt-typedoc2md/options/typedoc2md"></a>

## grunt-typedoc2md/options/typedoc2md
> options/typedoc2md.js: grunt-typedoc2md


* [grunt-typedoc2md/options/typedoc2md](#module_grunt-typedoc2md/options/typedoc2md)
    * [~getOptions()](#module_grunt-typedoc2md/options/typedoc2md..getOptions) ⇒ <code>Object</code>
    * [~getConfig(value)](#module_grunt-typedoc2md/options/typedoc2md..getConfig) ⇒ <code>string</code>
    * [~getDryrun([value])](#module_grunt-typedoc2md/options/typedoc2md..getDryrun) ⇒ <code>boolean</code>
    * [~getTaskOptions(task)](#module_grunt-typedoc2md/options/typedoc2md..getTaskOptions) ⇒ <code>Object</code>
    * [~toArgs(grunt, task, [options])](#module_grunt-typedoc2md/options/typedoc2md..toArgs) ⇒ <code>Promise.&lt;Array.&lt;Object&gt;&gt;</code>


<br><a name="module_grunt-typedoc2md/options/typedoc2md..getOptions"></a>

### grunt-typedoc2md/options/typedoc2md~getOptions() ⇒ <code>Object</code>
> Defines and returns the set of options that is passed to task 'typedoc2md'.

**Returns**: <code>Object</code> - check_outdated default options  

<br><a name="module_grunt-typedoc2md/options/typedoc2md..getConfig"></a>

### grunt-typedoc2md/options/typedoc2md~getConfig(value) ⇒ <code>string</code>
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


<br><a name="module_grunt-typedoc2md/options/typedoc2md..getDryrun"></a>

### grunt-typedoc2md/options/typedoc2md~getDryrun([value]) ⇒ <code>boolean</code>
> Determines whether the task runs as a dry run (#77). The first of
>  these that is set applies:
> 
>  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
>     count as not set;
>  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
>     or `""` counts as not set;
>  3. the default `false`.
> 
>  `DRYRUN` is read only if the option is not set.

**Returns**: <code>boolean</code> - `true` for a dry run  
**Throws**:

- <code>TypeError</code> If `value` is neither `true`, `false`, `null` nor
                       `undefined`, or if the option is not set and
                       `DRYRUN` is neither `"true"`, `"false"` nor `""`.
                       Strings are not accepted as option values.


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>boolean</code>, <code>null</code> | the value of the option `dryrun` |


<br><a name="module_grunt-typedoc2md/options/typedoc2md..getTaskOptions"></a>

### grunt-typedoc2md/options/typedoc2md~getTaskOptions(task) ⇒ <code>Object</code>
> Returns grunt task specific options for 'typedoc2md'.
>  Note: 'typedoc2md' default options and configuration
>        options have already been merged!
> 
>  `dryrun` is determined by `getDryrun`: if the option is not set, the
>  environment variable `DRYRUN` decides (#77).

**Returns**: <code>Object</code> - 'typedoc2md' options for grunt task  
**Throws**:

- <code>TypeError</code> If `dryrun` or `DRYRUN` has an invalid value (see `getDryrun`)


| Param | Type |
| --- | --- |
| task | <code>grunt.task</code> | 


<br><a name="module_grunt-typedoc2md/options/typedoc2md..toArgs"></a>

### grunt-typedoc2md/options/typedoc2md~toArgs(grunt, task, [options]) ⇒ <code>Promise.&lt;Array.&lt;Object&gt;&gt;</code>
> Convert grunt task specific options for 'typedoc2md' to an 
>  array of arguments, which will be used for calling typedoc.
>  The promise is rejected if `dryrun` or the environment variable
>  `DRYRUN` has an invalid value (see `getDryrun`), or if `config` is
>  missing or invalid (see `getConfig`). If `typedoc-plugin-markdown` is
>  `null` or `undefined`, its default applies.

**Returns**: <code>Promise.&lt;Array.&lt;Object&gt;&gt;</code> - { args, opts }  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> |  |
| task | <code>grunt.task</code> |  |
| [options] | <code>Object</code> | used instead of the options of the task |


<!-- markdownlint-disable-file -->
