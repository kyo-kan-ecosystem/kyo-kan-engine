const { PluginPackLoader } = require("./loader.cjs")




class PluginPackLoaderBuilder {
    constructor(targetClass = PluginPackLoader) {
        this.targetClass = targetClass
    }
    /**
     * 
     * @param {import("../../../protocol").SharedStoreBuildersAndConfigure} shared 
     * @returns 
     */
    build(shared) {
        return new this.targetClass(shared.configure.values.scenario.pluginpack.defaultname)
    }

}


module.exports = { PluginPackLoaderBuilder }