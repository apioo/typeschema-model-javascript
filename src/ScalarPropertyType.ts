import type {BooleanPropertyType} from "./BooleanPropertyType";
import type {IntegerPropertyType} from "./IntegerPropertyType";
import type {NumberPropertyType} from "./NumberPropertyType";
import type {StringPropertyType} from "./StringPropertyType";
import type {PropertyType} from "./PropertyType";

/**
 * The abstract base type for properties which hold a single simple value: string, integer, number or boolean.
 */
export interface ScalarPropertyType extends PropertyType {
}

