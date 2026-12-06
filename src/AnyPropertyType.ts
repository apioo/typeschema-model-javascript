import type {PropertyType} from "./PropertyType";

/**
 * A property which accepts any JSON value: object, array, string, number, boolean or null.
 */
export interface AnyPropertyType extends PropertyType {
    type: "any"
}

