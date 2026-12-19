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
import{floodgate as t}from"../floodgate.js";import{loggingApi as i}from"../../common/loggingApi.js";import{isSecureIpcSurfaceActive as n,MAIN_WORLD_INJECT_CAPTURE_PATH as e}from"./module.js";const o="gemini-inject-hook",r=["https://gemini.google.com/*"];let c=null;async function s(){return c||(c=(async()=>{try{const i=await async function(){const[i,e]=await Promise.all([t.hasFlag("dc-cv-gemini-convert-pdf-add-cta"),t.hasFlag("dc-cv-gemini-convert-pdf-replace-pill")]);return(i||e)&&n("gemini_inject")}(),c=(await chrome.scripting.getRegisteredContentScripts({ids:[o]})).length>0;i&&!c?await chrome.scripting.registerContentScripts([{id:o,matches:r,js:[e,"content_scripts/gemini/main_world/gemini-inject-hook.js"],runAt:"document_start",world:"MAIN"}]):!i&&c&&await chrome.scripting.unregisterContentScripts({ids:[o]})}catch(t){i.error({message:"Error toggling gemini-inject-hook content script",error:t?.message,stack:t?.stack})}finally{c=null}})(),c)}export{s as toggleGeminiInjectHooks};