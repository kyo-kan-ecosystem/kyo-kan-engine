const { AbstractSeriaraizableStore } = require('../../../../interfacade/store/seriaraizable.cjs')
const { Context } = require('../../class.cjs')
class Class extends AbstractSeriaraizableStore {
    /**
     * @type {import('../../../../interfacade/scenario/loader/protocol').ScenarioLoaderInterFace}
     */
    scenarioLoader
    /**
     * @param {import("../../../../interfacade/store/protocol").StoreInterface} store
     * @param {import("../../../../interfacade/scenario/loader/protocol").ScenarioLoaderInterFace} sceanrioLoader
     */
    constructor(store, sceanrioLoader, contextClass = Context) {
        super(store)
        this.contextClass = contextClass
        this.scenarioLoader = sceanrioLoader
    }

    /**
     * @param {import('../protocol').ContextStoreSeriaraizedValue} value
     * @returns {Promise<import('../protocol').ContextStoreValue>}
     */
    async _deseriaraize(value) {
        // @ts-ignore
        const context = new this.contextClass({ datas: value.context })
        const plugins = await this.scenarioLoader.loadPlugins(value.scenarioId)
        context.setPlugins(plugins.workflows, plugins.executors)
        return { context, scenarioId: value.scenarioId }


    }
    /**
     * 
     * @param {import('../protocol').ContextStoreValue} value
     * @returns {import('../protocol').ContextStoreSeriaraizedValue} 
     */
    _seriaraize(value) {
        return {
            context: value.context.getSerializableData(),
            scenarioId: value.scenarioId
        }

    }
}

module.exports = { Class }