import type {PropertyType} from "./PropertyType";

/**
 * A reference to a type which is defined under 'definitions', either in this document or in an imported one.
 */
export interface ReferencePropertyType extends PropertyType {
    type: "reference"
    target?: string
    template?: Record<string, string>
}

