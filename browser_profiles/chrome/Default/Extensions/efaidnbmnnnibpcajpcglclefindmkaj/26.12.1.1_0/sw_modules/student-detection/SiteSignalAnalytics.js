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
import{loggingApi as t}from"../../common/loggingApi.js";import{analytics as e}from"../../common/analytics.js";import{dcLocalStorage as n}from"../../common/local-storage.js";import{floodgate as o}from"../floodgate.js";import{CACHE_PURGE_SCHEME as s}from"../constant.js";import{SITE_SIGNAL_VISITED_LOG_MESSAGE as i,SITE_SIGNAL_ANALYTICS_FLAG as r}from"./constants.js";import{QualifyingListMatcher as a}from"./QualifyingListMatcher.js";import{studentDetectionModule as c}from"./StudentDetectionModule.js";const m=new a;export async function checkSiteSignalVisit(a){if("string"!=typeof a||!a.startsWith("http://")&&!a.startsWith("https://"))return;if(!await(async()=>{try{return await o.hasFlag(r,s.NO_CALL)}catch{return!1}})())return;let l;try{l=new URL(a)}catch{return}const{hostname:g}=l;if(!g)return;const u=await c.getConfig(),f=u?.siteSignals?.entries;if(!f?.length)return;const h=m.findMatch(g,{entries:f});if(!h)return;const p="https:"===l.protocol&&g.endsWith(".instructure.com")?/^\/courses\/[1-9]\d*(\/assignments)?\/?$/.exec(l.pathname):null,d=p&&(p[1]?"assignments":"course_home"),y=!0===h.entry?.logHostname,j=n.getItem("appLocale")||chrome.i18n.getMessage("@@ui_locale");if(((e,n,o,s,r)=>{try{t.info({message:i,domain:e,...!0===o?{hostname:n}:{},locale:r,...s?{pageType:s}:{}})}catch{}})(h.registrableDomain,g,y,d,j),p){const t=p[1]?"AssignmentsPage":"CourseHome";e.event(`DCBrowserExt:Canvas:${t}:Visited`,{source:"canvas_chrome",domain:y?g:h.registrableDomain,eventContext:`locale:${j}`},{frequency:"always"})}}export function initSiteSignalAnalytics(){chrome.tabs.onUpdated.addListener((t,e,n)=>{"complete"===e?.status&&n?.url&&checkSiteSignalVisit(n.url).catch(()=>{})})}