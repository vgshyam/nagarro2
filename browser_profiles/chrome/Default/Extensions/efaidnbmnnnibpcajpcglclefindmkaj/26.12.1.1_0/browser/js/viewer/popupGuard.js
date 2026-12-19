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
import{dcLocalStorage as a}from"../../../common/local-storage.js";export function createSinglePopupOpener({lockName:e,syncState:t,focusOwn:n,closeOthers:o,create:i}){let s=!1;const c=async a=>{await t().catch(()=>{}),await n(...a)||(await o(...a),await i(...a))};return{async open(...t){if(!0===a.getItem("singleUpsellSignInPopupEnabled")){if(navigator.locks?.request)await navigator.locks.request(e,()=>c(t));else if(!s){s=!0;try{await c(t)}finally{s=!1}}}else await i(...t)}}}