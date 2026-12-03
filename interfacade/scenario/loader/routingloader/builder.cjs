const { RoutingLoader } = require("./class.cjs")

class Builder {
    /**
     * 
     * @param {{[k in string]:import("../protocol").ScenarioLoaderRawBuilderInterface}} loaderBuilderMap 
     * @param {typeof RoutingLoader} targetClass 
     */
    constructor(loaderBuilderMap, targetClass = RoutingLoader) {
        this.loaderBuilderMap = loaderBuilderMap
        this.targetClass = targetClass

    }
    /**
     * 
     * @param {import("../../../protocol").SharedStoreBuildersAndConfigure} sharedStoreBuildersAndConfigure 
     */
    async build(sharedStoreBuildersAndConfigure) {
        /**
         * @type {Object<any, any>}
         */
        const loaderMapProms = {}
        for (const key in this.loaderBuilderMap) {
            const builder = this.loaderBuilderMap[key];
            const loaderProm = builder.build(sharedStoreBuildersAndConfigure)
            loaderMapProms[key] = loaderProm


        }
        const { namespace, epoc } = sharedStoreBuildersAndConfigure.configure.values.stores.scenario
        const interMidiateStoreProm = sharedStoreBuildersAndConfigure.memoryStoreBuilder.build(namespace, epoc)

        /**
         * @type {any}
         */
        const loaderMap = {}
        for (const key in loaderMapProms) {
            loaderMap[key] = await loaderMapProms[key]
        }
        const interMidateStore = await interMidiateStoreProm
        return new this.targetClass(loaderMap, interMidateStore)

    }
}
module.exports = { Builder }