const { StoreDependencyRegistrator } = require("../store/dependency_registator.cjs")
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
     * @param {*} senarioLoaderBuilder
     * @param {any} consistantStoreBuilder
     * @param {any} contexStoreBuilder
     */
    build(memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder, senarioLoaderBuilder, contexStoreBuilder) {
        /**
         * @type {import("./protocol").StoreBuildersShared}
         */
        const soreBuilderShared = { memoryStoreBuilder, temporaryStoreBuilder, consistantStoreBuilder }

        const sceanrioLoader = senarioLoaderBuilder.build(soreBuilderShared)
        /**
         * @type {import("../protocol").SharedObjects}
         */
        const sharedData = Object.assign({}, soreBuilderShared, { sceanrioLoader })
        const contextStore = contexStoreBuilder.build(sharedData)
        return new this.targetClass(contextStore, sceanrioLoader)



    }
}




module.exports = { Builder }