const { Scenario } = require("../../../class.cjs")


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
     * @param {typeof Scenario} [scenarioClass=Scenario]  
     */
    constructor(pluginPackLoader, resolver, store, scenarioClass = Scenario) {
        this.pluginPackLoader = pluginPackLoader
        this.store = store
        this.resolver = resolver
        this.scenarioClass = scenarioClass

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


        const proms = []
        for (const pluginPack of data.pluginPacks) {
            proms.push(this.resolver.resolve(pluginPack))

        }
        const formatedPaths = await Promise.all(proms)
        if (formatedPaths.indexOf(false) !== -1) {
            return { isExist: false }
        }




        // @ts-ignore
        const pluginPacks = await this.pluginPackLoader.load(formatedPaths)
        const scenario = new this.scenarioClass(pluginPacks, data.root, data.workflows, data.executors, data.boots)
        return { isExist: true, scenario }



    }
    /**
     * 
     * @param {*} scenario 
     */
    saveScenario(scenario) {

    }
}
module.exports = { Class }