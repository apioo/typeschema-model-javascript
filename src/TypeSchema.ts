import type {DefinitionType} from "./DefinitionType";
import type {ArrayDefinitionType} from "./ArrayDefinitionType";
import type {MapDefinitionType} from "./MapDefinitionType";
import type {StructDefinitionType} from "./StructDefinitionType";

/**
 * The top-level object of a TypeSchema document. It contains the imports, the definitions and the name of the root definition.
 */
export interface TypeSchema {
    definitions?: Record<string, ArrayDefinitionType|MapDefinitionType|StructDefinitionType>
    import?: Record<string, string>
    root?: string
}

