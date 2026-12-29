/**
 * The entry module; it needs the "paths" of tsconfig.json.
 *
 * @module optionfiles
 */
import { FACTOR } from "@alias/helper";

/**
 * Doubles a value.
 *
 * @param value the value
 */
export function double( value: number ): number {
  return value * FACTOR;
}
