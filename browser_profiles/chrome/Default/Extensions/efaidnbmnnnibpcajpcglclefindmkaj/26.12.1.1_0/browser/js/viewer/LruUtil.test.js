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
import e from"fs";import t from"path";import o from"vm";import{transformSync as n}from"@babel/core";const{code:i}=n(e.readFileSync(t.join(__dirname,"LruUtil.js"),"utf8"),{configFile:!1,babelrc:!1,plugins:["@babel/plugin-transform-modules-commonjs"]});describe("Recents writes",()=>{let e,t;beforeEach(async()=>{t={init:jest.fn().mockResolvedValue(void 0),getItem:jest.fn().mockReturnValue({isSyncedWithHistory:!0}),setItem:jest.fn().mockResolvedValue(void 0)};const n=o.createContext({exports:{},URL:URL,require:e=>{if("../../../common/local-storage.js"===e)return{dcLocalStorage:t};if("../content-util.js"===e)return{util:{}};throw new Error(`Unexpected LRU dependency: ${e}`)}});await o.runInContext(`(async () => { ${i} })()`,n);const s=n.exports.default;e=new s}),it("does not persist a session-backed combined email conversion",async()=>{const o="https://convert-pdf-webpage/?gmailCombineSessionId=opaque-session&acrobatPromotionSource=gmail_chrome-combine_convert_to_pdf_from_email";await e.writeAndSyncWithHistory(o,{filename:"Emails-combined.pdf",lastVisited:1}),expect(e.read(o)).toBeUndefined();const[,n]=t.setItem.mock.calls[0];expect(JSON.parse(n.filePath)).toEqual([])}),it("continues persisting reopenable PDF URLs",async()=>{const o="https://example.com/document.pdf",n={filename:"document.pdf",lastVisited:1};await e.writeAndSyncWithHistory(o,n),expect(e.read(o)).toEqual(n);const[,i]=t.setItem.mock.calls[0];expect(JSON.parse(i.filePath)).toEqual([[o,n]])})});