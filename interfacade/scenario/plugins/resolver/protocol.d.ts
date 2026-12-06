import { ScenarioPluginPackUrlFormat } from "../../protocol"
import { SharedStoreBuildersAndConfigure } from "../../../protocol"
export type ResolvedPath = { path: string, moduleName?: string | string[] }
export type ResolveResult = ResolvedPath | false

export interface ResolverInterface {
    resolve: (url: ScenarioPluginPackUrlFormat) => ResolveResult | Promise<ResolveResult>

}

export interface ResolverBuilderInterface {
    build: (sharedStoreBuildersAndConfigure: SharedStoreBuildersAndConfigure) => Promise<ResolverInterface> | ResolverInterface
}