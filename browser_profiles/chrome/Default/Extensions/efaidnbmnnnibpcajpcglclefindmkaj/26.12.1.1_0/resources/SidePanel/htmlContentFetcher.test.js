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
import{fetchAndSendHtmlContent as e}from"./htmlContentFetcher.js";import{dcLocalStorage as t}from"../../common/local-storage.js";import{isWebpageGenAIEnabled as n}from"../../common/util.js";jest.mock("../../common/local-storage.js",()=>({dcLocalStorage:{getItem:jest.fn()}})),jest.mock("../../common/loggingApi.js",()=>({loggingApi:{error:jest.fn()}})),jest.mock("../../common/util.js",()=>({isWebpageGenAIEnabled:jest.fn()})),jest.mock("../../browser/js/content-util.js",()=>({util:{consoleLog:jest.fn()}})),describe("side panel policy content boundary",()=>{let o;beforeEach(()=>{jest.clearAllMocks(),o={sendMessage:jest.fn()},t.getItem.mockReturnValue("false"),n.mockReturnValue(!0),chrome.tabs.sendMessage=jest.fn().mockResolvedValue({htmlContent:"<p>article</p>",textContent:"article",initialQuestion:"Summarize",disqualified:!1}),chrome.i18n.detectLanguage=jest.fn().mockResolvedValue({languages:[{language:"en",percentage:100}]})}),it("does not read or forward webpage content when disabled",async()=>{t.getItem.mockReturnValue("true"),n.mockReturnValue(!1),await e({cdn:o,tabId:1,touchpoint:"test"}),expect(chrome.tabs.sendMessage).not.toHaveBeenCalled(),expect(o.sendMessage).toHaveBeenCalledWith({type:"sidepanelHtmlContent",htmlContent:"",disqualified:!0,touchpoint:"test"})}),it("preserves content and questions when allowed",async()=>{await e({cdn:o,tabId:1,touchpoint:"test"}),expect(o.sendMessage).toHaveBeenCalledWith(expect.objectContaining({htmlContent:"<p>article</p>",initialQuestion:"Summarize",disqualified:!1,pageLanguage:"en"}))})});