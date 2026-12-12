const { deepmerge } = require('deepmerge')


/**
 * ```
 * const {PluginMangerTemplte} = require()
 * 
 * ```
 * 
 */
/**
 * @typedef {import('./protocol.d.ts').PluginManager} PluginManager
 * @implements {PluginManager}
 */
class PluginMangerTemplate {
    /**
     * 
     * @param {*} pluginClass
     * @param {import('../../exports/index.cjs').Scenario["Class"]} editorScenario
     * @param {Partial<import('./protocol').PluginMeta>} meta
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
    meta(language) {

        let _language = language
        if (language in this._languageTexts === false) {
            _language = this._defaultLanguage
        }
        if (_language in this._cache) {
            return this._cache
        }

        const languageText = this._languageTexts[_language]
        const baseMeta = this._meta
        this._cache[_language] = deepmerge(baseMeta, languageText)
        return this._cache[_language]








    }

    build() {
        return new this.pluginClass()
    }


}

module.exports = { PluginMangerTemplate }