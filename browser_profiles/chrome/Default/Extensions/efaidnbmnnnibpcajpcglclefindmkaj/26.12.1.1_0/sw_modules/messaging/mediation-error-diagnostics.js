/*************************************************************************
* ADOBE CONFIDENTIAL
* ___________________
*
*  Copyright 2015 Adobe Systems Incorporated
*  All Rights Reserved.
*
* NOTICE:  All information contained herein is, and remains
* the property of Adobe Systems Incorporated and its suppliers,
* if any.  The intellectual and technical concepts contained
* herein are proprietary to Adobe Systems Incorporated and its
* suppliers and are protected by all applicable intellectual property laws,
* including trade secret and or copyright laws.
* Dissemination of this information or reproduction of this material
* is strictly forbidden unless prior written permission is obtained
* from Adobe Systems Incorporated.
**************************************************************************/
const e=new Set(["Error","AggregateError","EvalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError","AbortError","TimeoutError","NetworkError"]),r=/^\s*at (?:[^()\r\n]* \()?(chrome-extension:\/\/[a-z0-9-]+\/[^()\s]+):(\d{1,9}):(\d{1,9})\)?$/,s=new Set(["/service-worker.js","/common/message-registry.js","/common/message-registry-core.js","/common/mediation-core.js","/common/messaging-constants.js","/sw_modules/communicate.js","/sw_modules/common.js","/sw_modules/floodgate.js","/sw_modules/util.js","/sw_modules/proxy.js","/sw_modules/CacheStore.js","/sw_modules/force-reset-service.js",...["message-gateway-core","service-worker-messaging-gateway","mediation-pipeline","op-migration-state","sender-tier","gateway-perf","gateway-perf-core","flag-ids","op-ids","op-manifest.default"].map(e=>`/sw_modules/messaging/${e}.js`),"/dist/extensionShared.js","/dist/vendor.js","/dist/otherVendors.js"]);export function getMediationErrorDiagnostics(o,t){const a={errorName:"UnknownError",errorLocation:"unavailable",errorDiagnosticsStatus:"unavailable"};try{const n=o?.name;e.has(n)&&(a.errorName=n);const i=o?.stack;if("string"!=typeof i||"string"!=typeof t||!t)return a;const m=[];i.slice(0,8192).split("\n").slice(1,21).some(e=>{const o=e.match(r);if(!o)return!1;const a=new URL(o[1]);return!(a.hostname!==t||!s.has(a.pathname)&&!/^\/dist\/\d{1,6}\.js$/.test(a.pathname))&&(m.push(`${a.pathname.slice(1)}:${o[2]}:${o[3]}`),3===m.length)}),m.length&&(a.errorLocation=m.join(" <- "),a.errorDiagnosticsStatus="captured")}catch{a.errorDiagnosticsStatus="failed"}return a}