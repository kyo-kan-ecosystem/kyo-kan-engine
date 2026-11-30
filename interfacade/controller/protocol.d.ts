
export interface ContextStore = {
    get: (id) => Promise<any> | any
    set: (id, context) => Promise<any> | any
}

