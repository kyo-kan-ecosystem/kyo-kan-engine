import { WithScenarioPath } from "../../interfacade/scenario_path/protocol";
import { PluginConfigureReadableProtocolBase, PluginConfigureBase } from "../../protocol/plugin/protocol"

export * from './plugin/protocol'
export type { AbstractWorkflow as WorkflowPlugin } from "./plugin/protocol.class.cjs"
export type WorkflowState<StateType = any, InitDataType = any, InitStateType = any> = {
    id: any;
    initData?: InitDataType;
    state?: StateType;
    initState?: InitStateType;



}

export type WorkflowStateMember = {
    workflow?: WorkflowState

}






export type SubworkflowDefinition = {
    plugin: string

}

export type WorkflowContextInit = {
    plugins?: Object,
    configures?: Object,
    pluginsClass?: any,
    configuresClass?: any,


}


