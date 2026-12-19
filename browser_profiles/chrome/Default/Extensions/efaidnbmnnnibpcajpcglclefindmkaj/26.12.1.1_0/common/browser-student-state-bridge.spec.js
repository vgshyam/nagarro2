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
import{buildBrowserStudentStateBridgePayload as e,buildBrowserStudentStateBridgeErrorPayload as t}from"./browser-student-state-bridge.js";describe("Student Space policy host bridge",()=>{it.each([!0,!1])("preserves explicit administrator denial %p independently of user preference",t=>{expect(e({enabled:!1,state:null,studySpaceExperienceFromPreference:!0,studentSpaceDisabledByAdmin:t},"request")).toEqual({messageId:"request",enabled:!1,state:null,studySpaceExperienceFromPreference:!0,studentSpaceDisabledByAdmin:t})}),it("does not turn a missing or failed worker response into permission to use Student Space",()=>{expect(e(void 0,"request").studentSpaceDisabledByAdmin).toBe(!0),expect(t("request")).toEqual({messageId:"request",enabled:!1,state:null,studentSpaceDisabledByAdmin:!0})})});