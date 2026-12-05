const { default: path } = require("node:path")
const { ensureArray } = require("../../../../src/util/ensure_array.cjs")
const { dynamicDefault } = require("../../../../src/util/is_void.cjs")


/**
 * 
 * @type {import('../protocol').PluginPackDefaultModuleNameType} 
 */
const DEFAULT_PLUGINPACK_NAME = 'Pack'

const DetectAbsPathPattern = process.platform.indexOf('win') === 0 ? new RegExp('^[a-zA-Z]+:') : new RegExp('^/')


class PluginPackLoader {


    /**
     * @type {string}
     * 
     */
    defaultPluginPackName
    /**
     * 
     * 
     * @param {string} defaultPluginPackName  
     */
    constructor(defaultPluginPackName = DEFAULT_PLUGINPACK_NAME) {

        this._loadPlugin = this._loadPluginPack.bind(this)
        this.defaultPluginPackName = defaultPluginPackName

    }


    /**
     * 
     * @param {import("../resolver/protocol").ResolvedPath[]} resolvedPaths 
     */
    async load(resolvedPaths) {
        const proms = []

        for (const resolvedPath of resolvedPaths) {


            proms.push(this._loadPluginPack(resolvedPath))


        }
        return await Promise.all(proms)

    }
    /**
     * @param {import("../resolver/protocol").ResolvedPath}  resolvedPath
     */
    async _loadPluginPack(resolvedPath) {
        const mod = await import(resolvedPath.path)
        const modNames = ensureArray(dynamicDefault(resolvedPath.moduleName, this.defaultPluginPackName))
        let ret = mod
        for (const modName of modNames) {
            ret = ret[modName]



        }

        return ret


    }
    /**
     * 
     * @param {string} targetPath 
     */
    _processPathToRelative(targetPath) {
        if (DetectAbsPathPattern.test(targetPath) === false) {
            return targetPath

        }
        return path.relative(__filename, targetPath).replaceAll('\\', '/')
    }

}

module.exports = { PluginPackLoader }