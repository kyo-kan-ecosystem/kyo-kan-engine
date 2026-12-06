

/**
 * @typedef {import("../protocol").ResolverInterface} ResolverInterface
 * @implements {ResolverInterface}
 */
class Class {
    /**
     * 
     * @param {import("../../../../store/protocol").StoreInterface} store 
     */
    constructor(store) {
        this.store = store

    }
    /**
     * 
     * @param {import("../../../protocol").ScenarioPluginPackUrlFormat} formatedUrl 
     */
    async resolve(formatedUrl) {
        if (formatedUrl.url.indexOf('://') === -1) {
            return false
        }

        const { isExist, value } = await this.store.get(formatedUrl.url)
        if (isExist === false) {
            return false
        }
        return {
            path: value,
            moduleName: formatedUrl.moduleName
        }


    }

}

module.exports = { Class }