import type {ScalarPropertyType} from "./ScalarPropertyType";

/**
 * A boolean value: true or false.
 */
export interface BooleanPropertyType extends ScalarPropertyType {
    type: "boolean"
    default?: boolean
}

