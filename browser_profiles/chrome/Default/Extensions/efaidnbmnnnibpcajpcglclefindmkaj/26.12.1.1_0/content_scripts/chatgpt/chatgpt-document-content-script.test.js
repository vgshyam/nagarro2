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
const fs=require("fs"),vm=require("vm"),parser=require("@babel/parser"),source=fs.readFileSync(require.resolve("./chatgpt-document-content-script.js"),"utf8"),statements=parser.parse(source).program.body[0].expression.callee.body.body;describe("ChatGPT deep research message failures",()=>{it.each([["type","chatgpt-deep-research-panel-state","ChatGPT deep research panel state update failed"],["content_op","show-direct-verb-error-toast","ChatGPT deep research error toast failed"]])("reports %s failures without private error text",async(e,r,t)=>{const a=statements.find(r=>"registerContentScriptMessageHandler"===r.expression?.callee?.property?.name&&r.expression.arguments[0]?.value===e).expression.arguments[1],s=jest.fn().mockResolvedValue(void 0),o=vm.runInNewContext(`(${source.slice(a.start,a.end)})`,{initialized:Promise.reject(new TypeError("private page data")),window:{location:{pathname:"/chat"}},chrome:{runtime:{sendMessage:s}}});await o({[e]:r}),expect(s).toHaveBeenCalledTimes(1),expect(s).toHaveBeenCalledWith({main_op:"log-error",log:{message:t,error:"TypeError"}})})});