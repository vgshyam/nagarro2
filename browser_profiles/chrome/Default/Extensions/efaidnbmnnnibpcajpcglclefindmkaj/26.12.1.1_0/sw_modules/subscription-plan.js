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
import{authProvider as n}from"./auth-provider.js";import{getCachedSubscriptionPlan as t}from"../common/cached-ims-user-state.js";import{loggingApi as e}from"../common/loggingApi.js";let r=null,o=0;export async function getSubscriptionPlan(){try{return t()?await n.isUserSignedIn()?t():null:Date.now()-o<3e5?null:(r||(r=n.refreshUserStateWithSubscription().then(n=>{const r=n?t():null;return n&&!r&&(o=Date.now(),e.warn({context:"Subscription plan",message:"User state returned no usable subscription plan"})),r}).catch(n=>(o=Date.now(),e.warn({context:"Subscription plan",message:"Subscription plan lookup failed",error:n?.message||String(n)}),null)).finally(()=>{r=null})),await r)}catch(n){return null}}