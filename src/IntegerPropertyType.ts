import type {ScalarPropertyType} from "./ScalarPropertyType";

/**
 * A whole number without a fractional part.
 */
export interface IntegerPropertyType extends ScalarPropertyType {
    type: "integer"
    default?: number
}

