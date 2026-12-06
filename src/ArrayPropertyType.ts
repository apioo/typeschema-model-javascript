import type {CollectionPropertyType} from "./CollectionPropertyType";

/**
 * A property which holds an ordered list where all items have the same type.
 */
export interface ArrayPropertyType extends CollectionPropertyType {
    type: "array"
}

