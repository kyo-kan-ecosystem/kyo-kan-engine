/**
 *@type {import('../src/index.cjs')} 
 */
const Src = require('../src/index.cjs')

/**
 * @type {import('../interfacade/index.cjs')}
 */
const InterFacade = require('../interfacade/index.cjs')

/**
 * @type {import('../interfacade/controller/index.cjs')}
 */
const Controller = require('../interfacade/controller/index.cjs')

/**
 * @type {import('../interfacade/scenario_path/scenario_path.cjs')}
 */
const ScenarioPath = require('../ interfacade / scenario_path / scenario_path.cjs')


/**
 * @type {import('../interfacade/scenario/index.cjs')}
 */
const Scenario = require('../interfacade/scenario/index.cjs')
module.exports = { Src, InterFacade, Controller, ScenarioPath, Scenario }