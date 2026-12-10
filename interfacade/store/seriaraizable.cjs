
/**
 * 
 * @typedef {import('./protocol.js').StoreInterface} StoreInterface
 * @implements {StoreInterface}
 * @abstract
 */
class AbstractSeriaraizableStore {
    /**
     * @type {StoreInterface}
     */
    // @ts-ignore
    store

    /**
     * 
     * @param {StoreInterface} store
     *   
     */
    constructor(store) {

        this.store = store
    }
    /**
     * @param {string} key
     * @param {string} value
     * @param {number | undefined} [epoc]
     */
    // @ts-ignore
    async set(key, value, epoc) {
        const seriaraized = JSON.stringify(this._seriaraize(value))
        // @ts-ignore
        await this.store.set(key, seriaraized, epoc)

    }
    /**
     * 
     * @param {*} value 
     */
    _seriaraize(value) {
        throw 'Not Implement'
    }
    /**
     * 
     * @param {*} value 
     */
    _deseriaraize(value) {
        throw 'Not Implement'
    }
    /**
     * 
     * @param {*} key 
     * @returns {Promise<import('./protocol.js').StoreGetResponse>}
     */
    async get(key) {

        const result = await this.store.get(key)
        if (result.isExist === false) {
            return result
        }
        return {
            isExist: true,
            value: await this._deseriaraize(JSON.parse(result.value))

        }




    }
}

module.exports = { AbstractSeriaraizableStore }