
import { SerializedHistoryData } from "../../history/protocol"
export type ContextHistoryInit = {
    history?: SerializedHistoryData<number>;
    contextBranchId: any;
}