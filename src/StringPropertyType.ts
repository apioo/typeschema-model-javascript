import type {ScalarPropertyType} from "./ScalarPropertyType";

/**
 * A text value, optionally with a specific format.
 */
export interface StringPropertyType extends ScalarPropertyType {
    type: "string"
    default?: string
    format?: string
}

