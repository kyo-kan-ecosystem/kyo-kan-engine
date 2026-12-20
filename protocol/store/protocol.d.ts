export interface StoreInterface<ValueType = any> {

    get(key: string): Promise<{ value: ValueType, isExist: boolean }>
    set(key: string, value: ValueType, epoc: number | undefined): Promise<void>




}
