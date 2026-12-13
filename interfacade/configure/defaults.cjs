
/**
 * @type {import("./protocol").InterfacadeConfigure} 
 *  */
const DEFAULT_CONFIGURE = {
    stores: {
        scenario: { namespace: 'scenario', epoc: 3600 * 24 },
        context: { namespace: 'context', epoc: 3600 * 24 },
        resolver: {
            registered: {
                namespace: 'resolver_registerd'
            }
        }




    },
    scenario: {
        pluginpack: {
            defaultname: 'Pack'
        }
    }

}

module.exports = {
    DEFAULT_CONFIGURE
}