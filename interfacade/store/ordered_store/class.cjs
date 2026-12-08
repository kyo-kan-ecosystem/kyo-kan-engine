
class Class {
    /**
     * @type {import('../protocol.js').StoreInterface[]}
     */
    stores

    /**
     *
     * @param {import('../protocol.js').StoreInterface[]} stores
     */
    constructor(stores = []) {
        this.stores = stores
    }
    /**
     * @param {string} key
     */
    async get(key) {
        let index = 0
        const len = this.stores.length
        /**
         * @type {import("../protocol.js").StoreGetResponse}
         */
        const res = { isExist: false }
        while (index < len) {
            const store = this.stores[index]
            index++
            const result = await store.get(key)
            if (result.isExist === true) {
                res.isExist = true
                res.value = result.value
                break

            }


        }
        if (res.isExist === false) {
            return res
        }

        while (index > -1) {
            const store = this.stores[index]
            index--
            // @ts-ignore
            store.set(key, res.value)


        }
        return res
    }
    /**
     * @param {string} key
     * @param {any} value
     * @param {number | undefined} epoc
     */
    async set(key, value, epoc) {
        let index = 0
        const len = this.stores.length
        while (index < len) {
            const store = this.stores[index]
            index++
            store.set(key, value, epoc)


        }

    }

}

module.exports = { Class }