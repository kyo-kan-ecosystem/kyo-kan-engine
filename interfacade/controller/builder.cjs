const { InterfacadeConfigRepositry } = require("../configure/repositry.cjs")
const { Controller } = require("./controller.cjs")
class Builder {
    /**
     * 
     * @param {typeof Controller} [targetClass=Controller] 
     */
    constructor(targetClass = Controller) {
        this.targetClass = targetClass

    }

    /**
     * @param {*} memoryStoreBuilder
     * @param {*} temporaryStoreBuilder
     * @param {import("../scenario/loader/protocol").ScenarioLoaderBuilderInterface} senarioLoaderBuilder
     * @param {any} consistantStoreBuilder
     * @param {any} contexStoreBuilder
     * @param {import("../configure/repositry.cjs").InterfacadeConfigRepositryClass} [configure=InterfacadeConfigRepositry] 
     */
    async build(memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder, senarioLoaderBuilder, contexStoreBuilder, configure = InterfacadeConfigRepositry) {
        /**
         * @type {import("../protocol").SharedStoreBuildersAndConfigure}
         */
        const soreBuilderShared = { memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder, configure }

        const scenarioLoader = await senarioLoaderBuilder.build(soreBuilderShared)
        /**
         * @type {import("../protocol").SharedObjects}
         */
        const sharedData = Object.assign({}, soreBuilderShared, { scenarioLoader })
        const contextStore = contexStoreBuilder.build(sharedData)
        return new this.targetClass(contextStore, scenarioLoader)



    }
}




module.exports = { Builder }