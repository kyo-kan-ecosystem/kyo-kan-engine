

export type ScenarioPluginPackUrlFormat = {
    url: string;
    moduleName?: string | undefined
}
export type ScenarioJsonFormat = {
    root: any;
    workflows?: any;
    executors?: any;
    boots?: Array<any>;
    pluginPacks: ScenarioPluginPackUrlFormat[]



}