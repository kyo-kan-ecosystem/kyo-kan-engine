const { Class } = require("./class.cjs");

/**
 * @typedef {import("../protocol").ResolverBuilderInterface} ResolverBuilderInterface
 * @implements {ResolverBuilderInterface}
 */
class Builder {
    constructor(targetClass = Class) {
        this.targetClass = Class


    }
    /**
     * @param {import("../../../../protocol").SharedStoreBuildersAndConfigure} sharedStoreBuildersAndConfigure
     */
    build(sharedStoreBuildersAndConfigure) {
        const namespace = sharedStoreBuildersAndConfigure.configure.values.stores.resolver.registered.namespace
        const store = sharedStoreBuildersAndConfigure.consistantStoreBuilder.build(namespace, -1)
        this.resolver = new this.targetClass(store)
        return this.resolver


    }

}

module.exports = { Builder }