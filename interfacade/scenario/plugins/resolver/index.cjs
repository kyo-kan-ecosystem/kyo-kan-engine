/**
 * @type {import('./registered/index.cjs')}
 */
const Registered = require('./registered/index.cjs')
/**
 * @type {import('./npm_library/index.cjs')}
 */
const NpmLibraly = require('./npm_library/index.cjs')

/**
 * @type {import('./ordered_condition/index.cjs')}
 */
const OrderedCondition = require('./ordered_condition/index.cjs')
module.exports = { Registered, NpmLibraly, OrderedCondition }