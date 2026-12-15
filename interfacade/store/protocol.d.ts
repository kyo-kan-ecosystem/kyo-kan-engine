
export type StoreGetResponse<ValueType = any> = { value?: ValueType, isExist: boolean }
export interface StoreInterface<ValueType = any> {

    get(key: string): Promise<StoreGetResponse<ValueType>>
    set(key: string, value: ValueType, epoc?: number | undefined): Promise<void>




}

export interface StoreBuilderInterface {
    build: (nameSpace: string, epoc: number) => StoreInterface
}

export interface ConsistantStoreBuilderInterFace {
    build: (nameSpace: string) => StoreInterface
}