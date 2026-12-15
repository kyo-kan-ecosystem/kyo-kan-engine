import type { InterfacadeConfigRepositryClass } from "../configure/repositry.cjs";
import type { ContextStoreBuilder } from "../../src/context/store/builder.cjs"
import { ScenarioLoaderBuilderInterface } from "../scenario/loader/protocol";
import { ConsistantStoreBuilderInterFace, StoreBuilderInterface } from "../store/protocol";


export type ControllerBuildParameter = {

    memoryStoreBuilder: StoreBuilderInterface;
    temporaryStoreBuilder: StoreBuilderInterface;
    senarioLoaderBuilder: ScenarioLoaderBuilderInterface;
    consistantStoreBuilder: ConsistantStoreBuilderInterFace;
    contexStoreBuilder: ContextStoreBuilder;
    configure: InterfacadeConfigRepositryClass;

}