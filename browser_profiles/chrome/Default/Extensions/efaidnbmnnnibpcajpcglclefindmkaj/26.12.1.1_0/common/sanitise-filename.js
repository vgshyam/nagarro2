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
const e=/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i;export const sanitiseHeaderFilename=e=>{if(!e)return;const t=e.replace(/[\p{Cc}\p{Bidi_Control}\p{Noncharacter_Code_Point}\uFEFF]/gu,"_");return/[^\p{Cf}.\s~]/u.test(t)?t:void 0};export const sanitiseDownloadFilename=t=>{if(!t)return;const n=t.replace(/[\p{Cc}\p{Cf}\p{Noncharacter_Code_Point}<>:"/\\|?*]/gu,"_").replace(/^[.\s~]+|[.\s~]+$/gu,"");return n?e.test(n.split(".")[0].trimEnd())?`_${n}`:n:void 0};const t=t=>{let n=(t||"").toString().replace(/[\x00-\x1F\x7F<>:"/\\|?*]/g,"").replace(/\s+/g," ").trim().replace(/[.\s]+$/,"");const r=n.split(".")[0];return r&&e.test(r)&&(n=`_${n}`),n};export const buildSafeFilename=(e,n,r="webpage")=>{let a=t(e);const l=Math.max(1,240-n.length);if(a.length>l){let e=l;const t=a.charCodeAt(e-1);t>=55296&&t<=56319&&(e-=1),a=a.slice(0,e).replace(/[.\s]+$/,"")}return a||(a=r),a+n};export const HTML_FILE_EXTENSION=".html";export const TIMESTAMPED_FILENAME_MAX_TITLE_LENGTH=20;const n=e=>{if("string"==typeof e&&e)try{return Intl.getCanonicalLocales(e.replace(/_/g,"-"))[0]}catch(e){return}};export const buildTimestampedFilename=(e,r,{fallbackFilename:a="webpage",maxTitleLength:l=20,date:i=new Date,locale:o}={})=>{const c=t(e)||t(a)||"webpage",s=Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(c),({segment:e})=>e),g=` - ${new Intl.DateTimeFormat(n(o)??n(globalThis.chrome?.i18n?.getUILanguage?.()),{month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit"}).format(i).replace(/[\u00A0\u202F]/g," ").replace(/:/g,"∶")}`,p=240-g.length-r.length,m=s.slice(0,l);let u=m.join(""),d=m.length<s.length?"…":"";for(;m.length&&u.length+d.length>p;)m.pop(),u=m.join(""),d="…";return buildSafeFilename(`${u.trimEnd()}${d}${g}`,r,a)};export const buildSafeFilenameWithExt=(e,t)=>{const n=e||"",r=n.lastIndexOf("."),a=r>0?n.slice(0,r):n,l=r>0?n.slice(r):"";return buildSafeFilename(a,l,t)};