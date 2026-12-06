import type {PropertyType} from "./PropertyType";

/**
 * A placeholder for a type which is not fixed yet. The concrete type is chosen through the 'template' of a reference which points to the surrounding definition.
 */
export interface GenericPropertyType extends PropertyType {
    type: "generic"
    name?: string
}

