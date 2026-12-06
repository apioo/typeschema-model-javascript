import type {CollectionDefinitionType} from "./CollectionDefinitionType";

/**
 * An ordered list where all items have the same type.
 */
export interface ArrayDefinitionType extends CollectionDefinitionType {
    type: "array"
}

