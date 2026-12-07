const { PluginPackLoaderBuilder } = require('../../../plugins/loader/builder.cjs')
const { Class } = require('./class.cjs')


const DEFAULT_PLUGINPACK_LOADER_BUILDER = new PluginPackLoaderBuilder()
/**
 * @typedef {import("../../protocol").ScenarioLoaderRawBuilderInterface}ScenarioLoaderRawBuilderInterface
 * @implements {ScenarioLoaderRawBuilderInterface}
 */
class Builder {
    /**
     * @param {import('../../../plugins/resolver/npm_library/builder.cjs').ResolverBuilderInterface} resolverBuilder 
     * @param {PluginPackLoaderBuilder} [pluginPackLoaderBuilder=DEFAULT_PLUGINPACK_LOADER_BUILDER] 
     * @param {typeof Class} [targetClass=Class] 
     */
    constructor(resolverBuilder, pluginPackLoaderBuilder = DEFAULT_PLUGINPACK_LOADER_BUILDER, targetClass = Class) {
        this.targetClass = targetClass
        this.pluginPackLoaderBuilder = pluginPackLoaderBuilder
        this.resolverBuilder = resolverBuilder

    }
    /**
     * @param {import('../../../../protocol').SharedStoreBuildersAndConfigure} shared
     */
    async build(shared) {
        const namespace = shared.configure.values.stores.scenario.namespace
        const pluginPackLoader = this.pluginPackLoaderBuilder.build(shared)
        const resolver = await this.resolverBuilder.build(shared)
        const store = shared.consistantStoreBuilder.build(namespace)
        return new this.targetClass(pluginPackLoader, resolver, store)

    }
}

module.exports = { Builder }

