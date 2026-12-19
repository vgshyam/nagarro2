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
import{loggingApi as e}from"../common/loggingApi.js";import{getRrvMessagePayloadBytes as t,RRV_PENDING_MAX_BYTES as r}from"../common/rrv-message-utils.js";const n=new Map,s=new Map,o=e=>"string"==typeof e&&e.length>0;function d(e,t){n.forEach((r,s)=>{r.tabId!==e||void 0!==t&&r.frameId!==t||n.delete(s)})}function i(e,t){chrome.tabs.sendMessage(e.tabId,{...t,tabId:e.tabId},{documentId:e.documentId}).catch(()=>{n.get(t.viewerInstanceId)===e&&n.delete(t.viewerInstanceId)})}export async function registerRenderTarget(t,r){if(!o(t)||!function(e){return e?.id===chrome.runtime.id&&"string"==typeof e.url&&(e.url.split(/[?#]/)[0]===chrome.runtime.getURL("viewer.html")&&Number.isInteger(e.tab?.id)&&e.tab.id>=0&&Number.isInteger(e.frameId)&&"string"==typeof e.documentId&&e.documentId.length>0)}(r))return;const a={tabId:r.tab.id,frameId:r.frameId,documentId:r.documentId};d(a.tabId,a.frameId),n.set(t,a);const m=s.get(t);if(m){if(clearTimeout(m.timer),s.delete(t),Date.now()>=m.expiresAt)return void e.error({message:"RRV: pending render queue expired; dropping messages"});m.messages.forEach(e=>i(a,e))}}export async function deliverToRenderTarget(d){const{viewerInstanceId:a}=d;if(!o(a))return e.error({message:"RRV: rejected byte-relay message without a valid viewerInstanceId"}),!1;const m=n.get(a);return m?(i(m,d),!0):function(n,o){const d=t(o);let i=s.get(n);return d>r||i&&(i.messages.length>=10||i.bytes+d>r)?(e.error({message:"RRV: pending render queue full; dropping message"}),!1):(i||(i={messages:[],bytes:0,expiresAt:Date.now()+6e4,timer:setTimeout(()=>{s.delete(n),e.error({message:"RRV: pending render queue expired; dropping messages"})},6e4)},s.set(n,i)),i.messages.push(o),i.bytes+=d,!0)}(a,d)}export function clearRrvRoutingForTab(e){d(e),s.forEach((t,r)=>{t.messages.some(t=>t.tabId===e)&&(clearTimeout(t.timer),s.delete(r))})}