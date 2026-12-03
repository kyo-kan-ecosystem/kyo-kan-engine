

/**
 * @typedef {import("../../protocol").ScenarioLoaderRawInterFace} ScenarioLoaderRawInterFace
 * @implements {ScenarioLoaderRawInterFace}
 */
class Class {
    /**
     * 
     * @param {{[k in string]:import("../../../class.cjs").Scenario}} scenarioMap 
     */
    constructor(scenarioMap) {
        this.scenarioMap = scenarioMap

    }
    /**
     * @param {import("../../protocol").ScenarioID} scenarioID
     */
    async loadScenario(scenarioID) {
        if (scenarioID.id in this.scenarioMap === false) {
            return { isExist: false }
        }
        return {
            isExist: true,
            scenario: this.scenarioMap[scenarioID.id]
        }
    }
}

module.exports = { Class }