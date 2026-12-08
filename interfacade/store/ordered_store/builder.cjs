const { Class } = require("./class.cjs")


class Builder {
    /**
     * @param {import("../protocol.js").StoreBuilderInterface[]} builders
     */
    constructor(builders = [], step = 2, storeClass = Class) {
        this.builders = builders
        this.step = step
        this.storeClass = storeClass
        //this.build = this.build.bind(this)
    }
    /**
     *
     * @param {any} nameSpace
     * @param {any} epoc
     * @param {import("../protocol.js").StoreBuilderInterface[]} builders
     * @returns {import("../protocol.js").StoreInterface}
     */
    build(nameSpace, epoc, builders = []) {

        const _builders = this.builders.concat(builders)
        let index = _builders.length - 1
        let _epoc = epoc
        const stores = []
        while (index > 0) {
            const builder = _builders[index]
            const store = builder.build(nameSpace, _epoc)
            _epoc = _epoc / this.step
            index -= 1
            stores.unshift(store)

        }
        return new this.storeClass(stores)

    }
}

module.exports = { Builder }