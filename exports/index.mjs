import { createRequire } from "module"
// @ts-ignore
const require = createRequire(import.meta.url);

/**
 *@type {import('../src/index.cjs')} 
 */
export const Src = require('../src/index.cjs')
/**
 * @type {import('../interfacade/controller/index.cjs')}
 */
export const Controller = require('../interfacade/controller/index.cjs')

/**
 * @type {import('../interfacade/scenario_path/scenario_path.cjs')}
 */
export const ScenarioPath = require('../interfacade/scenario_path/scenario_path.cjs')




export const { Scenario } = require('../interfacade/scenario/class.cjs')
export const { ScenarioPluginPack } = require('../interfacade/scenario/plugins/pluginpack.cjs')

export const { PluginManager } = require('../interfacade/pluginmanager/class.cjs')

