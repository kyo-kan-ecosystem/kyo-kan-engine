const { InterfacadeConfigRepositry } = require("../configure/repositry.cjs")
const { Controller } = require("./class.cjs")
class Builder {
    /**
     * 
     * @param {typeof Controller} [targetClass=Controller] 
     */
    constructor(targetClass = Controller) {
        this.targetClass = targetClass

    }
    /**
     * 
     * @param {import("./protocol.d.ts").ControllerBuildParameter} param0 
     * @returns 
     */

    async build({ memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder, senarioLoaderBuilder, contexStoreBuilder, configure = InterfacadeConfigRepositry }) {
        /**
         * @type {import("../protocol").SharedStoreBuildersAndConfigure}
         */
        const soreBuilderShared = { memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder, configure }

        const scenarioLoader = await senarioLoaderBuilder.build(soreBuilderShared)
        /**
         * @type {import("../protocol").SharedObjects}
         */
        const sharedObject = Object.assign({}, soreBuilderShared, { scenarioLoader })
        const contextStore = await contexStoreBuilder.build(sharedObject)
        return new this.targetClass(contextStore, scenarioLoader)



    }
}




module.exports = { Builder }