const deepmerge = require("deepmerge")
const { DEFAULT_CONFIGURE } = require("./defaults.cjs")


class InterfacadeConfigRepositryClass {
    /**
     * 
     * @type {import("./protocol").InterfacadeConfigure} defaultConfigure 
     */
    values
    constructor(defaultConfigure = DEFAULT_CONFIGURE) {
        this.values = defaultConfigure

    }
    /**
     * @param {Partial<import("./protocol").InterfacadeConfigure>} configure
     */
    update(configure) {
        this.values = deepmerge(this.values, configure)

    }



}

const InterfacadeConfigRepositry = new InterfacadeConfigRepositryClass()

module.exports = { InterfacadeConfigRepositry, InterfacadeConfigRepositryClass }