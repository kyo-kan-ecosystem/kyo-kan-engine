const { ContextNotFoundError } = require("./error.cjs")

class Controller {
    /**
     * @type {import("../../src/context/store/protocol").ContextStore}
     */
    contextStore


    /**
     * @type {import("../scenario/loader/protocol").ScenarioLoaderInterFace}
     * 
     * 
     */
    sceanrioLoader

    /**
     * @param {import("../../src/context/store/protocol").ContextStore} contextStore
     * @param {import("../scenario/loader/routingloader/class.cjs").ScenarioLoaderInterFace} scenarioLoader
     */
    constructor(contextStore, scenarioLoader) {
        this.sceanrioLoader = scenarioLoader
        this.contextStore = contextStore

    }


    /**
     * 
     * @param {*} id 
     * @param {*} request 
     * @param {*} api
     * @param {*} contextId  
     */
    async runFromScenarioId(id, contextId, request, api = {}) {

        const context = await this._getContetxtFromScenario(id, request, api)
        if (context === false) {
            return false
        }
        // @ts-ignore
        await this.contextStore.set(contextId, { context, scenarioId: id })
        return await this._run(context, request)
    }
    /**
     * 
     * @param {*} scenarioId 
     * @param {*} request 
     * @param {*} api 
     */
    async _getContetxtFromScenario(scenarioId, request, api) {

        const { isExist, context } = await this.sceanrioLoader.loadContext(scenarioId)
        if (isExist === false) {
            return false
        }
        context?.setApi(api)
        return context

    }
    /**
     * 
     * @param {*} id 
     * @param {*} request 
     * @param {*} api 
     * @returns 
     */
    runContext(id, request, api = {}) {
        const context = this._getContext(id, request, api)
        return this._run(context, request)

    }
    /**
     * 
     * @param {*} id 
     * @param {*} request 
     * @param {*} api 
     */
    async _getContext(id, request, api) {
        const res = await this.contextStore.get(id)
        if (res.isExist === false) {
            throw new ContextNotFoundError(id)
        }
        const context = res.value?.context
        context?.setApi(api)
        return context

    }
    /**
     * 
     * @param {*} context 
     * @param {*} request 
     */
    async _run(context, request) {

    }


}


module.exports = { Controller }