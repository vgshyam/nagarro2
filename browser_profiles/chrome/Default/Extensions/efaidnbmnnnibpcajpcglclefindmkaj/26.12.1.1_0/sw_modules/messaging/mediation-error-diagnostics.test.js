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
import{getMediationErrorDiagnostics as e}from"./mediation-error-diagnostics.js";describe("mediation error diagnostics",()=>{const t="test-extension",r=`chrome-extension://${t}`;it.each([[TypeError,"l is not a function"],[SyntaxError,"Invalid or unexpected token"]])("keeps only extension-owned, allowlisted frame locations for %s",(o,a)=>{const n=new o(a);n.stack=`${n.name}: ${a}\n    at https://private.example/document?token=secret:1:2\n    at other (chrome-extension://other-extension/sw_modules/floodgate.js:3:4)\n    at secretFunction (${r}/sw_modules/messaging/mediation-pipeline.js?token=secret:18:1093)\n    at ${r}/dist/482.js:2:1234\n    at ${r}/common/private-account.js:5:6\n    at ${r}/sw_modules/messaging/service-worker-messaging-gateway.js:18:500\n    at ${r}/service-worker.js:18:20`;const s=e(n,t);expect(s).toEqual({errorName:o.name,errorLocation:"sw_modules/messaging/mediation-pipeline.js:18:1093 <- dist/482.js:2:1234 <- sw_modules/messaging/service-worker-messaging-gateway.js:18:500",errorDiagnosticsStatus:"captured"}),expect(JSON.stringify(s)).not.toMatch(/secret|private|other-extension|chrome-extension|secretFunction/)}),it.each([null,"private error text",{},{name:"private-name",stack:"private-stack"}])("does not serialize nonstandard thrown values: %p",r=>{expect(e(r,t)).toEqual({errorName:"UnknownError",errorLocation:"unavailable",errorDiagnosticsStatus:"unavailable"})}),it("bounds the inspected stack and does not search arbitrary error-message lines for URLs",()=>{const o=new Error("private message");o.stack=`Error: ${r}/sw_modules/floodgate.js:1:2\n${"x".repeat(8192)}\n    at ${r}/sw_modules/messaging/mediation-pipeline.js:18:100`,expect(e(o,t)).toEqual({errorName:"Error",errorLocation:"unavailable",errorDiagnosticsStatus:"unavailable"})}),it("does not accept an extension-looking URL without the current extension identity",()=>{const t=new Error("failure");t.stack=`Error: failure\n    at ${r}/service-worker.js:18:20`,expect(e(t).errorLocation).toBe("unavailable")}),it("exposes diagnostic collection failure without replacing the original fault",()=>{const r=new TypeError("l is not a function");Object.defineProperty(r,"stack",{get(){throw new Error("stack unavailable")}}),expect(e(r,t)).toEqual({errorName:"TypeError",errorLocation:"unavailable",errorDiagnosticsStatus:"failed"})})});