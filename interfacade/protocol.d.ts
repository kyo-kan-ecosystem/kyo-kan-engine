import { ScenarioLoaderInterFace } from "./scenario/loader/protocol"
import { StoreBuilderInterface } from "./store/protocol"

export type StoreBuildersShared = {
    memoryStoreBuilder: StoreBuilderInterface,
    temporaryStoreBuilder: StoreBuilderInterface,
    consistantStoreBuilder: StoreBuilderInterface
}
export type SharedData = StoreBuildersShared & {
    scenarioLoder: ScenarioLoaderInterFace
}
