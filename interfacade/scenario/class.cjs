const { isVoid } = require('../../src/util/is_void.cjs')


class Scenario {

    /**
     * @type {any?}
     */
    root
    /**
     * @type {{[k in string]:any}}
     */
    workflows

    /**
     * @type {{[k in string]:any}}
     */
    executors

    /**
     * @type {any[]}
     */
    boots



    /**
     * @type {import('./plugins/pluginpack.cjs').ScenarioPluginPack[]}
     */
    pluginPacks
    /**
     * 
     * @param {import('./plugins/pluginpack.cjs').ScenarioPluginPack[]} pluginPacks
     * @param {*} [root=undefined] 
     * @param {any[]} [boots=[]] 
     * @param {any} [executors={}]  
     * @param {any} [workflows={}]  
     */
    constructor(pluginPacks = [], root = undefined, workflows = {}, executors = {}, boots = []) {

        this.workflows = Object.assign({}, workflows)
        this.executors = Object.assign({}, executors)
        this.boots = boots.concat([])

        this.pluginPacks = pluginPacks.concat([])


    }

    /**
     * 
     * @param {*} configure 
     */
    setRoot(configure) {
        this.root = configure

    }
    /**
     * 
     * @param {*} name 
     * @param {*} configure 
     */
    addNamedWorkflow(name, configure) {
        this.workflows[name] = configure

    }
    /**
     * 
     * @param {*} name 
     * @param {*} configure 
     */
    addNamedExecutor(name, configure) {
        this.executors[name] = configure

    }
    /**
     * 
     * @param {*} configure 
     */
    addBoot(configure) {
        this.boots.push(configure)
    }
    /**
     * 
     * @returns {import('./protocol.js').ScenarioJsonFormat}
     */
    getSeriaraizableData() {
        const pluginPacks = []
        for (const pluginPack of this.pluginPacks) {
            /**
             * @type {import('./protocol.js').ScenarioPluginPackUrlFormat}
             */
            const pluginPackURL = { url: pluginPack.url }
            if (isVoid(pluginPack.moduleName) === false) {
                pluginPackURL.moduleName = pluginPack.moduleName
            }
            pluginPacks.push(pluginPackURL)

        }
        /**
         * @type {Object<any, any>}
         */
        const seriaraizeData = { pluginPacks }
        for (const key in this) {
            if (key.indexOf('_') === -1) {
                continue
            }
            if (key === 'pluginPacks') {
                continue
            }
            const property = this[key];
            seriaraizeData[key] = property


        }
        return seriaraizeData


    }









}

module.exports = { Scenario }