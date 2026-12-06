import type {ArrayDefinitionType} from "./ArrayDefinitionType";
import type {MapDefinitionType} from "./MapDefinitionType";
import type {StructDefinitionType} from "./StructDefinitionType";

/**
 * The abstract base type for all entries under 'definitions'. A definition is either a struct, a map or an array. It contains the fields which all of them share.
 */
export interface DefinitionType {
    deprecated?: boolean
    description?: string
    type?: string
}

