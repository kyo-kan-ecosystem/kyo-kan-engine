import { ScenarioPluginPackUrlFormat } from "../../protocol"

export type ResolvedPath = { path: string, moduleName?: string | string[] }
export type ResolveResult = ResolvedPath  ｜ false

export interface ResolverInterface {
    resolve: (urls: ScenarioPluginPackUrlFormat[]) => ResolveResult | false

}

export interface ResolverBuilder {
    build: () => ResolverInterface
}