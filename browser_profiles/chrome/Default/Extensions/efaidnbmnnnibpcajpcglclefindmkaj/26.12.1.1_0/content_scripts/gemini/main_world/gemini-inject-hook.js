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
!function(){if(window.acrobatGeminiInjectHookInstalled)return;window.acrobatGeminiInjectHookInstalled=!0;const t=[];let e=null;function n(n,o){if(!function(t){try{const e=new URL(t);return"gemini.google.com"===e.hostname&&e.pathname.includes("/_/BardChatUi/data/batchexecute")&&e.search.includes("rpcids=hNvQHb")}catch{return!1}}(n))return;const i=n=>{var o,i;o="acrobat-gemini-api-data",i={responseData:n},e?e({eventType:o,detail:i}):(t.length>=1e3&&t.shift(),t.push({eventType:o,detail:i}))};try{const t=o();"function"==typeof t?.then?t.then(i,()=>{}):i(t)}catch{}}setTimeout(()=>{e||(t.length=0)},1e4),Object.defineProperty(window,"__acrobat_inject_a",{set(n){const o=Object.getOwnPropertyDescriptor(window,"__acrobat_inject_b");o&&o.set&&(window.__acrobat_inject_b={token:n.token,buffer:t,setActiveSend(t){e=t}})},configurable:!1,enumerable:!1});const o=XMLHttpRequest.prototype,i=o.send;if(o.send=function(...t){return this.addEventListener("load",function(){n(this.responseURL,()=>this.response)}),i.apply(this,t)},"function"==typeof window.fetch){const t=window.fetch;window.fetch=function(...e){const o=t.apply(this,e);return o.then(t=>n(t?.url,()=>t.clone().text()),()=>{}),o}}}();