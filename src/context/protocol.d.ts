import type { StatesContext } from "../states/context.cjs"
import type { BordsContext } from "../bords/context.cjs"

import type { WorkflowsContext } from "../workflow/context.cjs"
import type { HistoriesContext } from "../history/context.cjs"
import type { ExecutorsContext } from "../executor/context.cjs"
import { EngineContext } from "../engine/context.cjs"
export type StackTrees = {
    states: StatesContext,
    bords: BordsContext
}

export type ImutableDataContexts = {
    workflows: WorkflowsContext,
    executors: ExecutorsContext,
    engine: EngineContext
}

export type ImutableData = {
    [k in keyof ImutableDataContexts]: any
}

export type MutableDataContexts = {
    bords: BordsContext,
    histories: HistoriesContext,
    states: StatesContext,
}





export type ContextDataInterFace = ImutableDataContexts & MutableDataContexts


export type ForkFunctionType = (id: number | undefined, context: any) => any
export interface MaybeForkInterface {
    fork: ForkFunctionType
}

export type MaybeForkType = {
    fork?: ForkFunctionType
}
export type MaybeForkTypeMap = {
    [key: string]: MaybeForkType
}
export type ContextSerializableData = Partial<{
    states: any,
    engine: any,
    bords: any,
    workflows: any,
    histories: any,
    branches: any,
    executors: any,
    _countRef: { n: number }
    _linkMap: Object
    _branchId: number

}>


export type ContextApi<FunctionsType = any, ReporterType = any> = {
    functions?: FunctionsType,
    reporter?: ReporterType,
}





export type ContextInheritance<FunctionsType extends MaybeForkTypeMap = any, ReporterType extends MaybeForkTypeMap = any> = {
    states: any,
    engine: any,
    bords: any,
    workflows: any,
    histories: any,
    functions: any,
    branches: any,
    reporter: any,
    executors: any,
    _countRef: any,
    _linkMap: any
    branchId: number



}

