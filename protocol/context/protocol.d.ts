import type { Context } from '../../src/context/class.cjs';
export type Contexts = Context[]
export type MaybeContexts = Contexts | Context;
export type SerializableClass = {
    getSerializableData(): any
}



