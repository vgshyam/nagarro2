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
import{STUDENT_SPACE_POLICY_KEY as t}from"../common/student-space-policy.js";import{loggingApi as o}from"../common/loggingApi.js";import{refreshAddWebpageContextMenusForAllTabs as a}from"./add-webpage-to-project.js";import{resolveAndSyncStudentToolsFabState as e}from"./student-tools-touchpoints/student-tools-fab-touchpoint.js";import{resolveStudentToolsContextMenuArm as s,resolveStudentToolsFabArm as i}from"./student-tools-touchpoints/student-tools-touchpoint-module.js";export async function onStudentSpacePolicyChanged(n){if(Object.hasOwn(n,t))try{await Promise.all([s(),i()]);const[t]=await chrome.tabs.query({active:!0,lastFocusedWindow:!0});null!=t?.id&&(await a(t.id),await e(t.id))}catch{o.warn({message:"Failed to refresh Student Space surfaces after administrator policy change"})}}