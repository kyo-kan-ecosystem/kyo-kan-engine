

const { ScenarioIntermidiateExpressionBuilder } = require("../../intermidiate_expression/builder.cjs")
const { ScenarioIntermidiateExpression } = require("../../intermidiate_expression/class.cjs")


const DEFAULT_INTERMEDIATE_EXPRESSION_BUILDER = new ScenarioIntermidiateExpressionBuilder()

/**
 * @typedef {import("../protocol").ScenarioLoaderInterFace} ScenarioLoaderInterFace
 * @implements {ScenarioLoaderInterFace}
 */
class RoutingLoader {
    /**
     * @type {{[k in string]: import("../protocol").ScenarioLoaderRawInterFace}}
     */
    loaderMap

    /**
     * 
     * @param {import("../../../store/protocol").StoreInterface} interMidiateStore 
     * @param {ScenarioIntermidiateExpressionBuilder} interMidiateExpressionBuilder  
     * @param {*} loaderMap 
     */
    constructor(loaderMap = {}, interMidiateStore, interMidiateExpressionBuilder = DEFAULT_INTERMEDIATE_EXPRESSION_BUILDER) {
        this.loaderMap = loaderMap

        this.interMidiateStore = interMidiateStore
        this.interMidiateExpressionBuilder = interMidiateExpressionBuilder


    }
    /**
     * @param {import("../protocol").ScenarioID} scenarioID
     */
    async loadContext(scenarioID) {
        const loadResult = await this.loadScenarioFromId(scenarioID)
        if (loadResult.isExist === false) {
            return { isExist: false }

        }
        // @ts-ignore
        return await this._loadContext(loadResult.scenario)
    }
    /**
     * 
     * @param {import("../../intermidiate_expression/class.cjs").ScenarioIntermidiateExpression?} scenario 
     *  
     */
    async _loadContext(scenario) {
        const context = await scenario?.getContext()
        const plugins = await scenario?.pluginBundle.getWorkflowAndExecutorPlugins()
        context?.setPlugins(plugins?.workflows, plugins?.executors)
        return Object.assign({ isExist: true }, context)
    }
    /**
     * @param {import("../protocol").ScenarioID} scenarioID
     * @returns {Promise<import("../protocol").PluginsLoadResult>}
     */
    async loadPlugins(scenarioID) {

        const loadResult = await this.loadScenarioFromId(scenarioID)
        if (loadResult.isExist === false) {
            return { isExist: false }

        }
        const plugins = await loadResult.scenario?.pluginBundle.getWorkflowAndExecutorPlugins()
        return Object.assign({ isExist: true }, plugins)




    }

    /**
     * @param {import("../protocol").ScenarioID} scenarioID
     * @returns {Promise<import("../protocol").ScenarioLoadResult>}
     */
    async loadScenarioFromId(scenarioID) {
        const interMidateId = this._generateId(scenarioID)
        const intermidiateResult = await this.interMidiateStore.get(interMidateId)
        if (intermidiateResult.isExist === true) {
            return { isExist: true, scenario: intermidiateResult.value }
        }
        const loadResult = await this.loaderMap[scenarioID.nameSpace].loadScenario(scenarioID)
        if (loadResult.isExist === false) {
            return { isExist: false }

        }

        const interMidateExpression = await this.interMidiateExpressionBuilder.build(loadResult.scenario)
        await this.interMidiateStore.set(interMidateId, interMidateExpression)
        return { isExist: true, scenario: interMidateExpression }



    }
    /**
     * 
     * @param {import("../../class.cjs").Scenario} scenario 
     */
    async getContextFromScenario(scenario) {

        const interMidateExpression = await this.interMidiateExpressionBuilder.build(scenario)
        return await this._loadContext(interMidateExpression)
    }




    /**
     * @param {import("../protocol").ScenarioID} scenarioId
     */
    _generateId(scenarioId) {
        return `${scenarioId.nameSpace}:${scenarioId.id}`

    }

}

module.exports = { RoutingLoader }