import { Context } from "../../../protocol/index.cjs"
import { SharedObjects, SharedStoreBuildersAndConfigure } from "../../protocol"
import type { Scenario } from "../class.cjs"
import type { ScenarioIntermidiateExpression } from "../intermidiate_expression/class.cjs"

export type PluginsLoadResult = {
    isExist: boolean,
    workflows?: any,
    executors?: any
}
export type ContextLoadResult = {
    isExist: boolean,
    context?: Context
}
export type ScenarioID = {
    nameSpace: string,
    id: string
}

export type ScenarioLoadResult = {
    isExist: boolean,
    scenario?: ScenarioIntermidiateExpression
}
export interface ScenarioLoaderInterFace {
    loadContext: (scenarioID: ScenarioID) => Promise<ContextLoadResult>
    loadPlugins: (scenarioID: ScenarioID) => Promise<PluginsLoadResult>
    loadScenarioFromId: (scenarioID: ScenarioID) => Promise<ScenarioLoadResult>
    getContextFromScenario: (scenario: Scenario) => Promise<ContextLoadResult>


}
export type ScenarioLoadRawResult = {
    isExist: boolean,
    scenario?: Scenario
}
export interface ScenarioLoaderRawInterFace {

    loadScenario: (scenarioID: ScenarioID) => Promise<ScenarioLoadRawResult> | ScenarioLoadRawResult


}


export interface ScenarioLoaderBuilderInterface {

    build: (sharedStoreAndConfigure: SharedStoreBuildersAndConfigure) => Promise<ScenarioLoaderInterFace>
}

export interface ScenarioLoaderRawBuilderInterface {

    build: (sharedStoreAndConfigure: SharedStoreBuildersAndConfigure) => Promise<ScenarioLoaderRawInterFace> | ScenarioLoaderRawInterFace
}