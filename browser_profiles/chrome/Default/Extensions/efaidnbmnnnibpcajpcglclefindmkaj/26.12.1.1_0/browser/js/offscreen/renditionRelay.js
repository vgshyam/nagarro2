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
import{logError as e}from"./offscrenUtil.js";function r(e){const r=e?.viewerInstanceId;return"string"==typeof r&&r?r:void 0}export function forwardRapidRenditionResponse(t){const{imageBuffer:a,...n}=t;if(!a&&!0!==n.relayRenditionBytesEnabled)return void chrome.runtime.sendMessage({...n,target:"background",tab:{id:t.tabId}});let i;try{if(i=JSON.parse(n.pageRendition),!i||"object"!=typeof i||Array.isArray(i))throw new Error("Rendition metadata must be an object")}catch(r){return void e("RRV: failed to parse rendition",{errorMessage:r?.message})}const o=r(i);if(a)try{n.pageRendition=function(e,r){const t=new Blob([r],{type:e.mimeType||"application/octet-stream"}),a=URL.createObjectURL(t);return setTimeout(()=>URL.revokeObjectURL(a),9e4),JSON.stringify({...e,url:a})}(i,a),n.imageByteLength=a.byteLength}catch(r){return e("RRV: failed to prepare rendition",{errorMessage:r?.message}),void chrome.runtime.sendMessage({main_op:"rapidRenditionError",relayRenditionBytesEnabled:!0,...o&&{viewerInstanceId:o},tabId:t.tabId,pageNum:n.pageNum??i.pageNum,error:JSON.stringify({message:"rendition relay failed",viewerInstanceId:o,initialPageNum:i.initialPageNum}),target:"background",tab:{id:t.tabId}}).catch(r=>{e("RRV: failed to forward rendition error",{errorMessage:r.message})})}chrome.runtime.sendMessage({...n,relayRenditionBytesEnabled:!0,...o&&{viewerInstanceId:o},target:"background",tab:{id:t.tabId}}).catch(r=>{e("RRV: failed to forward rendition",{errorMessage:r.message})})}export function forwardRapidRenditionError(t){if(!0!==t.relayRenditionBytesEnabled)return void chrome.runtime.sendMessage({...t,target:"background",tab:{id:t.tabId}});let a;try{a=r(JSON.parse(t.error))}catch(r){e("RRV: failed to parse rendition error",{errorMessage:r?.message})}chrome.runtime.sendMessage({...t,...a&&{viewerInstanceId:a},target:"background",tab:{id:t.tabId}}).catch(r=>{e("RRV: failed to forward rendition error",{errorMessage:r.message})})}