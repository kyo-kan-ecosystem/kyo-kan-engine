import { ensureArray } from "../../src/util/ensure_array.cjs"
import { isVoid } from "../../src/util/is_void.cjs"

/**
 * 
 * @param {import("./protocol").ScenarioPluginPackUrlFormat} formatedUrl 
 */
function stringifiUrl(formatedUrl) {
    const { url, modulePath } = formatedUrl
    let urlArray = [url]
    if (isVoid(modulePath) === false) {
        // @ts-ignore
        urlArray = urlArray.concat(ensureArray(modulePath))


    }
    return urlArray.join(':')



}

module.exports = { stringifiUrl }