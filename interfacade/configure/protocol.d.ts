export type InterfacadeConfigure = {
    stores: {
        scenario: { namespace: string, epoc: number },
        context: { namespace: string, epoc: number },
        resolver: {
            registered: {
                namespace: string
            }
        }
    },
    scenario: {
        pluginpack: {
            defaultname: string
        }
    }
}