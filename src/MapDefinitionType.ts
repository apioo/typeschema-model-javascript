import type {CollectionDefinitionType} from "./CollectionDefinitionType";

/**
 * A map (dictionary) with arbitrary string keys, where all values have the same type.
 */
export interface MapDefinitionType extends CollectionDefinitionType {
    type: "map"
}

