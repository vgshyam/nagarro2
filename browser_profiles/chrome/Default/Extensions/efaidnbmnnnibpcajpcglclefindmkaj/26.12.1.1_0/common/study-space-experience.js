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
import{dcLocalStorage as e}from"./local-storage.js";import{isStudentSpaceAllowedByPolicy as t}from"./student-space-policy.js";import{STUDY_SPACE_ADD_WEBPAGE_ELIGIBLE_KEY as r}from"./constant.js";import{BROWSER_STUDENT_STATE_KEY as n,STUDY_SPACE_EXPERIENCE_ENABLED_KEY as c,STUDY_SPACE_EXPERIENCE_PREFERENCE_SET_KEY as a,LEARNER_TAG as i,ENGAGEMENT_STATE_TAG_FIELD as u}from"../sw_modules/student-detection/constants.js";export async function isStudySpaceExperienceDetected(){if(!await t())return!1;await e.init();const c="true"===e.getItem(r),a=function(e){if(!e)return null;try{return"string"==typeof e?JSON.parse(e):e}catch{return null}}(e.getItem(n)),o=a?.[u];return o===i||c}export async function getStudySpaceExperienceDefault(){return isStudySpaceExperienceDetected()}export async function getSavedStudySpaceExperienceFromPreference(){return await e.init(),"true"!==e.getItem(a)?null:"true"===e.getItem(c)}export async function getStudySpaceExperienceFromPreference(){return!!await t()&&getSavedStudySpaceExperienceFromPreference()}export async function resolveStudySpaceExperienceEnabled(){const e=await getStudySpaceExperienceFromPreference();return null!==e?e:isStudySpaceExperienceDetected()}export async function markStudySpaceExperiencePreferenceSet(){await e.init(),await e.setItem(a,"true")}export async function syncStudySpaceExperiencePreferenceFromDetection(){if(!await t())return;if(await e.init(),"true"===e.getItem(a))return;const r=await isStudySpaceExperienceDetected();await t()&&(r?await e.setItem(c,"true"):await e.removeItem(c))}