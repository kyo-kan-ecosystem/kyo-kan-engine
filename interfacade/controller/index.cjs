const { Builder } = require("./builder.cjs")
const { Controller: Class } = require("./class.cjs")
const builder = new Builder()
module.exports = { Builder, Class, builder }