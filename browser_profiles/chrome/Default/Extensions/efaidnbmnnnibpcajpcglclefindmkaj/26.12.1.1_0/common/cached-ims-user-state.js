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
import{CACHED_IMS_USER_STATE_KEY as e,SUBSCRIPTION_PLAN_TIER as t}from"./constant.js";import{dcLocalStorage as s}from"./local-storage.js";function n(e){return"string"==typeof e&&e.length>0}export function getCachedImsUserState(){const t=s.getItem(e);return function(e){return e&&"object"==typeof e&&n(e.userId)&&"anon"!==e.userId&&n(e.imsToken)}(t)?t:null}export function getCachedImsUserId(){return getCachedImsUserState()?.userId||null}export function getCachedSubscriptionPlan(){const e=getCachedImsUserState();return null!=e?.isFreeExceptGenAI&&function(e){return Boolean(e.subscriptionFetchedAt)&&Date.now()-e.subscriptionFetchedAt<=864e5}(e)?e.isFreeExceptGenAI?t.FREE:t.PAID:null}export function clearCachedImsUserState(){s.removeItem(e)}export function persistCachedImsUserState(t){if(!t?.isSignedIn||!t.userId||"anon"===t.userId)return void clearCachedImsUserState();if(!t.imsToken)return;const n=s.getItem(e),r={userId:t.userId,imsToken:t.imsToken,imsTokenExpiry:t.imsTokenExpiry,lastSyncAt:Date.now()};null!=t.userType||null!=t.isFreeExceptGenAI?(null!=t.userType&&(r.userType=t.userType),null!=t.isFreeExceptGenAI&&(r.isFreeExceptGenAI=t.isFreeExceptGenAI),null!=t.subscriptions&&(r.subscriptions=t.subscriptions),r.subscriptionFetchedAt=Date.now()):n&&"object"==typeof n&&n.userId===t.userId&&["userType","isFreeExceptGenAI","subscriptions","subscriptionFetchedAt"].forEach(e=>{null!=n[e]&&(r[e]=n[e])}),s.setItem(e,r)}export function touchCachedImsUserStateLastSyncAt(){const t=getCachedImsUserState();t&&(t.lastSyncAt=Date.now(),s.setItem(e,t))}