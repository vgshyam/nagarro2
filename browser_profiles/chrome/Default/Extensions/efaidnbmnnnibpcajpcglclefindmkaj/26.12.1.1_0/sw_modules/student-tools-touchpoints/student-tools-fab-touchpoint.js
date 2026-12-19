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
import{dcLocalStorage as t}from"../../common/local-storage.js";import{assertStudentSpaceAllowedByPolicy as o}from"../../common/student-space-policy.js";import{loggingApi as e}from"../../common/loggingApi.js";import{communicate as s}from"../communicate.js";import{ensureAndExtractWebpageHTML as a,showStudentSpacePolicyDeniedToast as n}from"../add-webpage-to-project.js";import{util as i}from"../util.js";import{getStudentToolsTouchpointConfig as r}from"../../common/student-tools-touchpoint-registry.js";import{resolveStudentToolsSurfaceEligibility as c,sendStudentToolsTouchpointEvent as m,constructStudentToolsCreateUrlForSurface as l}from"./student-tools-touchpoint-module.js";export async function resolveAndSyncStudentToolsFabState(o){try{const e=await chrome.tabs.get(o),{source:s,touchpointIds:a}=await c(e,"fab"),n=a[0]||null,i=n?r(n):null;n&&i?.fabLabelKey?(t.setItem("studentToolsFabTouchpointId",n),t.setItem("studentToolsFabEligibilitySource",s||""),t.setItem("studentToolsFabLabelKey",i.fabLabelKey)):(t.removeItem("studentToolsFabTouchpointId"),t.removeItem("studentToolsFabEligibilitySource"),t.removeItem("studentToolsFabLabelKey"))}catch(s){t.removeItem("studentToolsFabTouchpointId"),t.removeItem("studentToolsFabEligibilitySource"),t.removeItem("studentToolsFabLabelKey"),e.warn({message:"Failed to resolve student tools FAB state",error:s?.message||s?.stack,context:{tabId:o}})}}s.registerHandlers({studentToolsFabLaunch:async function(t,s){const c=s?.tab,{touchpointId:u,eligibilitySource:d}=t||{},b=r(u);if(c?.id&&b?.fabRoutingContext)try{await o();const t=await async function(t,o){const e=r(o);if(!e?.fabRoutingContext)throw new Error(`Unknown student tools FAB touchpoint: ${o}`);return l(t,o,e.fabRoutingContext)}(c,u),e=i.hostnameFromTabUrl(c);m(u,"fab","clicked",{domain:e,eligibilitySource:d}),await a(c.id),chrome.tabs.create({url:t,active:!0})}catch(t){if("student_space_disabled_by_admin"===t?.message)return void await n(c.id);e.error({message:"Error in student tools FAB launch flow",error:t?.message,stack:t?.stack,context:{touchpointId:u}})}}});