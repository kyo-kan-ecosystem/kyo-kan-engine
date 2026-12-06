const { Class } = require("./class.cjs")
const { Builder: NpmLibralyResolverBuilderClass } = require("../npm_library/builder.cjs")

const DEFULT_BUILDERS = [new NpmLibralyResolverBuilderClass()]
/**
 * @typedef {import("../protocol").ResolverBuilderInterface} ResolverBuilderInterface
 * @implements {ResolverBuilderInterface}
 */
class Builder {
    /**
     * 
     * @param {import("../protocol").ResolverBuilderInterface[]} resolverBuilders
     * @param {typeof Class} [targetClass=Class]  
     */
    constructor(resolverBuilders = DEFULT_BUILDERS, targetClass = Class) {
        this.resolverBuilders = resolverBuilders.concat([])
        this.targetClass = targetClass

    }
    /**
     * @param {import("../../../../protocol").SharedStoreBuildersAndConfigure} sharedStoreBuildersAndConfigure
     */
    async build(sharedStoreBuildersAndConfigure) {
        const resolvers = await Promise.all(this.resolverBuilders.map(function (resolverBuilder) {
            return resolverBuilder.build(sharedStoreBuildersAndConfigure)
        }))
        return new this.targetClass(resolvers)


    }
}
module.exports = { Builder }