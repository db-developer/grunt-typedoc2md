/**
 *  Source with one finding for each of three checks of the typedoc option
 *  'validation': a link without a target (invalidLink), a type that is not
 *  exported (notExported) and a constant without a comment (notDocumented).
 *  @module validation
 */

/** The type is used below, but not exported. */
interface NotExported {
  /** Any value. */
  value: string;
}

/**
 *  Links to {@link NoSuchSymbol}.
 *  @param param1 - A parameter with a type that is not exported.
 */
export function validation( param1: NotExported ): void {
  console.log( param1 );
}

export const notDocumented = "text";
