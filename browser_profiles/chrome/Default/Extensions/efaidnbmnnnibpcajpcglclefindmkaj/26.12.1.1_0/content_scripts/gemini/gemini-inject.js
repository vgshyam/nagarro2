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
(()=>{function t(t){document.dispatchEvent(new CustomEvent("acrobat-gemini-api-data",{detail:{responseData:t}}))}function n(n,e){if(function(t){try{const n=new URL(t);return"gemini.google.com"===n.hostname&&n.pathname.includes("/_/BardChatUi/data/batchexecute")&&n.search.includes("rpcids=hNvQHb")}catch(t){return!1}}(n))try{const n=e();"function"==typeof n?.then?n.then(t,()=>{}):t(n)}catch(t){}}function e(){n(this.responseURL,()=>this.response)}!function(){const t=XMLHttpRequest.prototype,n=t.send;t.send=function(...t){return this.addEventListener("load",e),n.apply(this,t)}}(),function(){if("function"!=typeof window.fetch)return;const t=window.fetch;window.fetch=function(...e){const o=t.apply(this,e);return o.then(t=>n(t?.url,()=>t.clone().text()),()=>{}),o}}()})();