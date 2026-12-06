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
        sharedStoreBuildersAndConfigure.configure

    }

}

module.exports = { Builder }