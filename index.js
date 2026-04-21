"use strict";

const path = require("path");

module.exports = {
    funcVersion: "0.4.6",
    wasmPath: path.join(__dirname, "dist", "funcfiftlib.wasm"),
    modulePath: path.join(__dirname, "dist", "funcfiftlib.js"),
};
