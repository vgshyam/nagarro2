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
import{dcLocalStorage as e}from"../common/local-storage.js";import{loggingApi as r}from"../common/loggingApi.js";import{FILENAME_CHARSETS_FEATURE as o,validateCharsetRegistry as t}from"../common/filename-decoders/charset-decoders.js";import{common as s}from"./common.js";import{forceResetService as a}from"./force-reset-service.js";export function refreshFilenameCharsets(){const m=s.getFilenameCharsetsUrl();return a.executeFeature(o,async()=>{const a=`ote-${o}-${s.getEnv()}`;try{const r=await fetch(m,{signal:AbortSignal.timeout(5e3)});if(!r.ok)throw new Error(`Filename charset config HTTP ${r.status}`);const s=t(await r.json());await e.setItemOrThrow(o,s)}catch(o){throw r.error({message:"DCBrowserExt:Viewer:FilenameCharsets:RefreshFailed",error:o?.message}),await e.removeItem(a),o}})}