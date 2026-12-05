

/**
 * @typedef {import("../../protocol").ScenarioLoaderRawInterFace} ScenarioLoaderInterFace
 * @implements {ScenarioLoaderInterFace}
 */
class Class {

    /**@type {import("../../../plugins/loader/loader.cjs").PluginPackLoader} */
    pluginPackLoader

    /**
     * @param {import("../../../plugins/loader/loader.cjs").PluginPackLoader} pluginPackLoader
     * @param {import("../../../plugins/resolver/protocol.d.ts").ResolverInterface} resolver 
     * @param {import("../../../../store/protocol").StoreInterface<string>} store 
     */
    constructor(pluginPackLoader, resolver, store) {
        this.pluginPackLoader = pluginPackLoader
        this.store = store
        this.resolver = resolver

    }
    /**
     * 
     * @param {import("../../protocol").ScenarioID} scenarioID  
     */
    async loadScenario(scenarioID) {
        const { isExist, value } = await this.store.get(scenarioID.id)
        if (isExist === false) {
            return { isExist }
        }
        /**
         * @type {import("../../../protocol").ScenarioJsonFormat}
         */
        // @ts-ignore
        const data = JSON.parse(value)
        this.resolver.resolve



        const pluginPacks = await this.pluginPackLoader.load(data.pluginPacks)




    }
    /**
     * 
     * @param {*} scenario 
     */
    saveScenario(scenario) {

    }
}
module.exports = { Class }