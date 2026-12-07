import type { InterfacadeConfigRepositryClass } from "./configure/repositry.cjs"
import { Scenario } from "./scenario/class.cjs"
import { ScenarioLoaderInterFace } from "./scenario/loader/protocol"
import { StoreBuilderInterface, ConsistantStoreBuilderInterFace } from "./store/protocol"

export type SharedStoreBuildersAndConfigure = {
    memoryStoreBuilder: StoreBuilderInterface,
    temporaryStoreBuilder: StoreBuilderInterface,
    consistantStoreBuilder: ConsistantStoreBuilderInterFace,
    configure: InterfacadeConfigRepositryClass
}


export type SharedObjects = SharedStoreBuildersAndConfigure & {
    scenarioLoader: ScenarioLoaderInterFace
}

