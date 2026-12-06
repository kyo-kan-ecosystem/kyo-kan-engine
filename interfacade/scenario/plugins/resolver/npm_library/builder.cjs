const { Class } = require("./class.cjs")

/**
 * @typedef {import("../protocol").ResolverBuilderInterface} ResolverBuilderInterface
 * @implements {ResolverBuilderInterface}
 */
class Builder {

    constructor(targetClass = Class) {
        this.targetClass = targetClass
    }
    /**
     * @param {import("../../../../protocol").SharedStoreBuildersAndConfigure} sharedStoreBuildersAndConfigure
     */
    build(sharedStoreBuildersAndConfigure) {
        return new this.targetClass()
    }

}

module.exports = { Builder }