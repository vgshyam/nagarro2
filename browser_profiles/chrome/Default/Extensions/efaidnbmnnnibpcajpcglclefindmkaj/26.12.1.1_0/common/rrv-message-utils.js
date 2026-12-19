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
export const RRV_PENDING_MAX_BYTES=104857600;export function getRrvMessagePayloadBytes(e){const t=void 0===e.imageByteLength?0:e.imageByteLength;return!Number.isSafeInteger(t)||t<0?1/0:Object.values(e).reduce((e,t)=>{if("string"!=typeof t)return e;let n=t.length;const r=/[\u0080-\u{10ffff}]/gu;let o=r.exec(t);for(;o;)n+=o[0].codePointAt(0)>2047?2:1,o=r.exec(t);return e+n},t)}