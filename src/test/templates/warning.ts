/**
 *  Source with a wrong tag: typedoc reports a warning and converts it anyway.
 *  @param {string} missing - The function has no such parameter.
 */
export function warning( param1: string ): void {
  console.log( param1 );
}
