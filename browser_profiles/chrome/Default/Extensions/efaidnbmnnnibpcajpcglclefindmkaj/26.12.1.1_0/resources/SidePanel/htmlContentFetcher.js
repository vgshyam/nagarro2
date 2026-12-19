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
import{loggingApi as e}from"../../common/loggingApi.js";import{isWebpageGenAIEnabled as t}from"../../common/util.js";import{util as n}from"../../browser/js/content-util.js";export async function fetchAndSendHtmlContent({cdn:o,tabId:i,touchpoint:a}){if(!t())return void o.sendMessage({type:"sidepanelHtmlContent",htmlContent:"",disqualified:!0,touchpoint:a});let r;try{r=await chrome.tabs.sendMessage(i,{main_op:"getHtmlContent"})}catch(t){let n;try{const e=await chrome.tabs.get(i);n=e?.url?new URL(e.url).hostname:void 0}catch{}e.error({message:"Sidepanel getHtmlContent failed",error:String(t),domain:n,tabId:i,touchpoint:a})}n.consoleLog("HTML: Response from content script: ",r),r||e.error({message:"Sidepanel getHtmlContent returned empty response",tabId:i,touchpoint:a});const s=await async function(e){return(await chrome.i18n.detectLanguage(e)).languages.reduce((e,t)=>e.percentage>t.percentage?e:t,{language:"en",percentage:0})}(r?.textContent||"");o.sendMessage({type:"sidepanelHtmlContent",htmlContent:r?.htmlContent||"",initialQuestion:r?.initialQuestion,disqualified:r?.disqualified??!0,htmlContentForDocOverview:r?.htmlContentForDocOverview,pageLanguage:s.language,url:r?.url,touchpoint:a,webpageSelectionInfo:r?.webpageSelectionInfo,webpageSelectionIntent:r?.webpageSelectionIntent})}