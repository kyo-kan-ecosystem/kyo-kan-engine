
/**
 * @typedef {import("../protocol").ResolverInterface} ResolverInterface
 * @implements {ResolverInterface}
 */
class Class {
    /**
     * 
     * @param {ResolverInterface[]} resolvers 
     */
    constructor(resolvers) {
        this.resolvers = resolvers

    }
    /**
     * 
     * @param {import("../../../protocol").ScenarioPluginPackUrlFormat} url 
     */
    async resolve(url) {

        for (const resolver of this.resolvers) {
            const resolveResult = await resolver.resolve(url)
            if (resolveResult !== false) {
                return resolveResult

            }

        }
        return false

    }

}

module.exports = { Class }