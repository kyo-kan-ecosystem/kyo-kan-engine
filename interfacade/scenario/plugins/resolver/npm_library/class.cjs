

/**
 * @typedef {import("../protocol").ResolverInterface} ResolverInterface
 * @implements {ResolverInterface}
 */
class Class {
    /**
     * 
     * @param {import("../../../protocol").ScenarioPluginPackUrlFormat} formatedUrl 
     */
    resolve(formatedUrl) {
        if (formatedUrl.url.indexOf('://') != -1) {
            return false

        }
        return {
            path: formatedUrl.url,
            moduleName: formatedUrl.moduleName
        }



    }

}

module.exports = { Class }