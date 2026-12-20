const { default: deepmerge } = require('deepmerge')



/**
 * ```
 * const {PluginMangerTemplte} = require()
 * 
 * ```
 * 
 */
/**
 * 
 * @typedef {import('../../protocol/plugin/protocol.d.ts')} PluginManagerType
 * @implements {PluginManagerType}
 */
class PluginManager {
    /**
     * @type {import('../scenario/class.cjs').Scenario}
     */
    editor
    /**
     * 
     * @param {*} pluginClass
     * @param {import('../scenario/class.cjs').Scenario} editorScenario
     * @param {Partial<import('../../protocol/plugin/protocol').PluginMeta>} meta
     * @param {*} defaultLanguage
     * @param {*} languageTexts     
     */
    constructor(pluginClass, editorScenario, meta, languageTexts, defaultLanguage) {
        this.pluginClass = pluginClass
        this.editor = editorScenario
        this._meta = meta
        this._languageTexts = languageTexts
        this._defaultLanguage = defaultLanguage
        this._cache = {}


    }
    /**
     * @param {string | undefined} language
     */
    meta(language) {

        let _language = language || ''
        // @ts-ignore
        if (language in this._languageTexts === false) {
            _language = this._defaultLanguage
        }
        // @ts-ignore
        if (_language in this._cache) {
            return this._cache
        }

        const languageText = this._languageTexts[_language]
        const baseMeta = this._meta
        // @ts-ignore
        this._cache[_language] = deepmerge(baseMeta, languageText)
        // @ts-ignore
        return this._cache[_language]








    }

    build() {
        return new this.pluginClass()
    }


}

module.exports = { PluginManager }