import type {CollectionPropertyType} from "./CollectionPropertyType";

/**
 * A property which holds a map (dictionary) with arbitrary string keys, where all values have the same type.
 */
export interface MapPropertyType extends CollectionPropertyType {
    type: "map"
}

