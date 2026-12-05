class AbstractScenarioPluginpackResolver {
    /**
     * @abstract
     * @param {string} url
     * @returns {import("./protocol")} 
     */
    resolve(url) {
        throw 'Not implemnted'
    }

}



module.exports = { AbstractScenarioPluginpackResolver }