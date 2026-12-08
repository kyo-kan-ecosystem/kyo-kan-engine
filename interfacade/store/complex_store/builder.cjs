const { Builder: OrderedStoreBuilder } = require("../ordered_store/builder.cjs")

class ComplexStoreBuilder extends OrderedStoreBuilder {
    /**
     * 
     * @param {*} param0 
     */
    constructor({ targetClass, step } = {}) {

        super(targetClass, step)
    }
    /**
     * @param {any} nameSpace
     * @param {any} epoc
     * @param {any} memoryStoreBuilder
     * @param {any} [seriaraizedDataStoreBuilder]
     */
    build(nameSpace, epoc, memoryStoreBuilder, seriaraizedDataStoreBuilder) {
        const builders = [memoryStoreBuilder, seriaraizedDataStoreBuilder]
        return super.build(nameSpace, epoc, builders)


    }

}

module.exports = { ComplexStoreBuilder }