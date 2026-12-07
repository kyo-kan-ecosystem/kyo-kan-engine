

/**
 * @typedef {import("../protocol").ResolverInterface} ResolverInterface
 * @implements {ResolverInterface}
 */
class Class {
    /**
     * 
     * @param {import("../../../protocol").ScenarioPluginPackUrlFormat} url 
     */
    resolve(url) {
        if (url.url.indexOf('://') != -1) {
            return false

        }
        return {
            path: url.url,
            moduleName: url.moduleName
        }



    }

}

module.exports = { Class }