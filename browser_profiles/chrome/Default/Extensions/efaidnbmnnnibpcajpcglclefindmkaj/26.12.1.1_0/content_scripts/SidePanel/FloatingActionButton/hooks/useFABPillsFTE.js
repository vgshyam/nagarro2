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
import{useState,useEffect,useRef,useCallback}from"react";import{sendAnalyticsEvent}from"../utils/fabUtils";export const useFABPillsFTE=(e,t,s,l)=>{const[r,n]=useState(!1),[c,i]=useState(!1),o=useRef(null),a=useCallback(()=>{n(!1),e(!1),t(!1)},[n,e,t]);useEffect(()=>{const r=s.registerShowPillsFte(async()=>{await initDcLocalStorage();const r=window.dcLocalStorage?.getItem("fabPillsFTEShown");r||s.hasShownSettingsMenu||(l.current&&(clearTimeout(l.current),l.current=null),i(!0),n(!0),e(!0),t(!0),window.dcLocalStorage?.setItem("fabPillsFTEShown",!0),o.current=setTimeout(()=>{a(),i(!1),o.current=null,sendAnalyticsEvent([["DCBrowserExt:FABPillsFTE:AutoDismissed"]])},15e3))});return()=>{r(),o.current&&(clearTimeout(o.current),o.current=null)}},[a,s,e,t,l]);return{showPills:r,setShowPills:n,isFTE:c,setIsFTE:i,handlePillsClose:async()=>{a(),i(!1),o.current&&(clearTimeout(o.current),o.current=null,c&&sendAnalyticsEvent([["DCBrowserExt:FABPillsFTE:Dismissed"]])),await initDcLocalStorage(),window.dcLocalStorage?.setItem("fabPillsFTEShown",!0)},collapseFAB:a,pillsFTETimeoutRef:o}};