
const { Class } = require("./class.cjs")



class Builder {
    /**
     * @type {import('../../../../interfacade/scenario/loader/protocol').ScenarioLoaderInterFace}
     */
    scenarioLoader

    /**
     * @param {any} temporaryStoreBuilder
     * @param {typeof Class} [targetClass]
     * @param {import("../../../../interfacade/scenario/loader/protocol").ScenarioLoaderInterFace} sceanrioLoader
     */
    constructor(temporaryStoreBuilder, sceanrioLoader, targetClass = Class) {
        this.temporaryStoreBuilder = temporaryStoreBuilder
        this.targetClass = targetClass
        this.scenarioLoader = sceanrioLoader


    }
    /**
     * 
     * @param {*} nameSpace 
     * @param {*} epoc
     *  
     */
    build(nameSpace, epoc) {
        const store = this.temporaryStoreBuilder.build(nameSpace, epoc)
        return new this.targetClass(store, this.scenarioLoader)


    }

}
module.exports = { Builder } 