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
(()=>{const e=e=>(e||[]).map(e=>document.querySelector(e)?.value).find(e=>!!e)||null,n={url:"",filename:"",fileExtension:""};let t=JSON.stringify(n);const r=n=>{const t=e(n.downloadUrlInput);return t&&((e,n)=>{try{return new URL(e).searchParams.has(n)}catch{return!1}})(t,n.tempAuthParam)?t:e(n.downloadUrlNoAuthInput)||t||(e=>{if(!(e?.hostSuffixes?.length&&e?.pathPrefixes?.length&&e?.sourcedocParam&&e?.docPages?.length&&e?.downloadPage&&e?.uniqueIdParam&&e?.extraQuery))return null;let n;try{n=new URL(window.location.href)}catch{return null}if(!e.hostSuffixes.some(e=>n.hostname.endsWith(e)))return null;const t=n.searchParams.get(e.sourcedocParam);if(!t)return null;const r=e.pathPrefixes.find(e=>n.pathname.includes(e));if(!r)return null;const o=n.pathname.slice(n.pathname.indexOf(r));if(!e.docPages.some(e=>o.toLowerCase().endsWith(`/${e.toLowerCase()}`)))return null;const s=o.slice(0,o.lastIndexOf("/")+1),l=t.replace(/[{}]/g,"").toLowerCase();return`${n.origin}${s}${e.downloadPage}?${e.uniqueIdParam}=${l}&${e.extraQuery}`})(n.pageUrlDownload)},o=o=>((e,r)=>{const{url:o,filename:s,fileExtension:l}=e||{},a=l?.replace(/^\./,"").toLowerCase()||null,i=o&&s&&a&&r.supportedFileExtensions.includes(a)?{url:o,filename:s,fileExtension:a}:n,u=JSON.stringify(i);u!==t&&(t=u,chrome.runtime.sendMessage({main_op:"msoffice-set-file-details",...i}).catch(()=>{}))})({url:r(o),filename:e(o.fileNameInput),fileExtension:e(o.fileExtensionInput)},o);chrome.runtime.sendMessage({main_op:"msoffice-get-filedetails-selectors"}).then(e=>{e&&(e=>{o(e);let n=null;const t=new MutationObserver(()=>{if(!chrome.runtime?.id)return t.disconnect(),void clearTimeout(n);n||(n=setTimeout(()=>{n=null,o(e)},250))});t.observe(document.body,{childList:!0,subtree:!0})})(e)}).catch(()=>{})})();