const { Class } = require('./class.cjs')

/**
 * @typedef {import("../../protocol").ScenarioLoaderRawBuilderInterface}ScenarioLoaderRawBuilderInterface
 * @implements {ScenarioLoaderRawBuilderInterface}
 */
class Builder {
    /**
     * 
     * @param {*} scenarioMap 
     * @param {*} targetClass 
     */
    constructor(scenarioMap, targetClass = Class) {
        this.targetClass = targetClass
        this.scenarioMap = scenarioMap
    }
    /**
     * @param {import('../../../../protocol').SharedStoreBuildersAndConfigure} shared
     */
    build(shared) {
        return new this.targetClass(this.scenarioMap)

    }
}

module.exports = { Builder }