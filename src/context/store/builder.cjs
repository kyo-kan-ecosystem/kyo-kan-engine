const { ComplexStoreBuilder } = require("../../../interfacade/store/complex_store/builder.cjs")
const { Builder: seriaraizeStoreBuilder } = require("./seriaraize/builder.cjs")

class ContextStoreBuilder extends ComplexStoreBuilder {


    /**
     * @param {typeof seriaraizeStoreBuilder} [seriaraizeStoreBuilderClass=seriaraizeStoreBuilder] 
     */
    constructor(seriaraizeStoreBuilderClass = seriaraizeStoreBuilder) {
        super()
        this.seriaraizeStoreBuilderClass = seriaraizeStoreBuilderClass


    }
    /**
     * 
     * @param {import("../../../interfacade/protocol").SharedObjects} share 
     */
    build(share) {
        const seriaraizeStoreBuilder = new this.seriaraizeStoreBuilderClass(share.temporaryStoreBuilder, share.scenarioLoader)
        const { namespace, epoc } = share.configure.values.stores.context
        return super.build(namespace, epoc, share.memoryStoreBuilder, seriaraizeStoreBuilder)

    }

}

module.exports = { ContextStoreBuilder }