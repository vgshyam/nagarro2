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
export function buildBrowserStudentStateBridgePayload(e,t){return{messageId:t,enabled:e?.enabled,state:e?.state??null,studySpaceExperienceFromPreference:e?.studySpaceExperienceFromPreference??null,studentSpaceDisabledByAdmin:!1!==e?.studentSpaceDisabledByAdmin}}export function buildBrowserStudentStateBridgeErrorPayload(e){return{messageId:e,enabled:!1,state:null,studentSpaceDisabledByAdmin:!0}}