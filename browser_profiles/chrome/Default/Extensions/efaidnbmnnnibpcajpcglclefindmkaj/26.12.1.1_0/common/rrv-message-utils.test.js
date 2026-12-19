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
import{getRrvMessagePayloadBytes as e}from"./rrv-message-utils.js";it.each([["ascii",5],["é",2],["€",3],["😀",4],["\ud800",3]])("counts UTF-8 string payload bytes for %p",(t,i)=>{expect(e({pageRendition:t,error:"err",perfMarker:"{}",tabId:7,relayRenditionBytesEnabled:!0})).toBe(i+5)}),it("includes image bytes retained behind a short Blob URL",()=>{const t={pageRendition:'{"url":"blob:extension/image"}',imageByteLength:16777216};expect(e(t)).toBe(t.pageRendition.length+t.imageByteLength)}),it.each([-1,1.5,NaN,1/0,"1024",null])("rejects invalid advertised image bytes %p",t=>{expect(e({pageRendition:"{}",imageByteLength:t})).toBe(1/0)});