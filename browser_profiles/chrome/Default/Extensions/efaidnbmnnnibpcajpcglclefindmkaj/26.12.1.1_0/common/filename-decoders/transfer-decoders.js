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
const r=/%(?![0-9a-f]{2})/i,t=/=(?![0-9a-f]{2})/i,e=/[^\x21-\x7e]|[?]/,n=/=[0-9a-f]{2}|[^=]/gi;export const TRANSFER_DECODERS={percent:t=>{if(r.test(t))throw new Error("Malformed percent encoding");const e=new TextEncoder,n=(t.match(/%[0-9a-f]{2}|[^%]+/gi)||[]).flatMap(r=>r.startsWith("%")?[parseInt(r.slice(1),16)]:Array.from(e.encode(r)));return Uint8Array.from(n)},b:r=>Uint8Array.from(atob(r),r=>r.charCodeAt(0)),q:r=>{if(t.test(r)||e.test(r))throw new Error("Malformed Q encoding");const o=r.match(n)||[];return Uint8Array.from(o,r=>r.startsWith("=")?parseInt(r.slice(1),16):"_"===r?32:r.charCodeAt(0))}};