import type {ScalarPropertyType} from "./ScalarPropertyType";

/**
 * A number which can have a fractional part (floating-point or decimal).
 */
export interface NumberPropertyType extends ScalarPropertyType {
    type: "number"
    default?: number
}

