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
import{dcLocalStorage as e}from"./local-storage.js";import{POPUP_CONTEXT as o,SIDE_PANEL_SURFACE as t}from"./constant.js";import{getFloodgateFlag as n}from"./util.js";import r from"../sw_modules/dynamic-tab-context-manager.js";import{getDirectFlowShowCount as a,getDirectFlowCompleteItemsFiltered as i,isGmailToolsConversionSource as c}from"../sw_modules/direct-verb-utils.js";import{loggingApi as p}from"./loggingApi.js";import{analytics as s,events as u}from"./analytics.js";export function logHomeOpenedProtocol(e){s.setArg("protocol",s.parseURL(e).protocol),s.event(u.HOME_OPENED_PROTOCOL)}export function closeSidePanelIfOpen(e,o,t,n){return!(!t||!e.getIsOpen(o))&&("function"==typeof chrome.sidePanel?.close&&(chrome.sidePanel.close({tabId:o}).catch(e=>p.warn(`Failed to close side panel via ${n}:`,e)),!0))}async function l(e){e?await chrome.action.setPopup({popup:"browser/js/popup.html",tabId:e}):p.error("Tab ID is required — cannot configure toolbar action for unknown tab")}async function d(o){return e.getItem("isSidePanelHomeEnabled")?async function(e){e?await chrome.action.setPopup({popup:"",tabId:e}):p.error("Tab ID is required — cannot configure toolbar action for unknown tab")}(o):l(o)}export async function clearTabPopupOverride(e){return d(e)}export async function openTabPopupOverride(e,o){try{return await l(o),await chrome.action.openPopup(e)}catch(e){return p.error("Error in opening the extension popup menu:",e),await clearTabPopupOverride(o),Promise.reject()}}export async function getTabPopupContext(e,t){if(t)try{const e=new URL(t).searchParams.get("context");if(e)return e}catch(e){}const p=r.getPopupContext(e,t);if(p&&p!==o.DEFAULT)return p;const s=await n("dc-cv-inactive-tab-direct-flow");if(a()<2){const e=await i();if(Array.isArray(e)&&e.length>0&&(s||e.some(e=>c(e.promotionSource))))return o.DIRECT_FLOW_COMPLETE}return o.DEFAULT}export async function configureActionOnTabContext(e){const t=await chrome.tabs.get(e).catch(()=>null),n=t?.url||t?.pendingUrl;return await getTabPopupContext(e,n)!==o.DEFAULT?l(e):d(e)}export function registerSidePanelClickHandler(o){chrome.action.onClicked.addListener(async n=>{const r=!!e.getItem("isSidePanelHomeEnabled");if(!r)return s.event(u.EXT_MENU_ICON_CLICKED),void await openTabPopupOverride({},n.id);s.event(u.EXT_MENU_ICON_CLICKED,{eventContext:t.HOME}),closeSidePanelIfOpen(o,n.id,r,"action click")||(logHomeOpenedProtocol(n.url),chrome.sidePanel.open({tabId:n.id}).catch(e=>p.warn("Failed to open side panel via action click:",e)))})}