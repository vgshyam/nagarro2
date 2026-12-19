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
jest.mock("./loggingApi.js",()=>({loggingApi:{error:jest.fn()}})),describe("Student Space managed policy",()=>{let e,a;beforeEach(()=>{jest.resetModules(),chrome.storage.managed.get.mockReset().mockResolvedValue({}),chrome.storage.onChanged.addListener.mockReset(),({loggingApi:a}=require("./loggingApi.js")),e=require("./student-space-policy.js")}),it.each([{},{DisableStudentSpace:"false"}])("preserves feature availability for %p",async a=>{chrome.storage.managed.get.mockResolvedValue(a),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!0)}),it("blocks Student Space when the administrator disables it",async()=>{chrome.storage.managed.get.mockResolvedValue({DisableStudentSpace:"true"}),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!1),await expect(e.assertStudentSpaceAllowedByPolicy()).rejects.toThrow("student_space_disabled_by_admin")}),it("does not install a separate policy change listener",async()=>{await e.isStudentSpaceAllowedByPolicy(),expect(chrome.storage.onChanged.addListener).not.toHaveBeenCalled()}),it.each(["false",void 0])("restores normal availability when the policy changes to %p",async a=>{chrome.storage.managed.get.mockResolvedValue({DisableStudentSpace:"true"}),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!1),chrome.storage.managed.get.mockResolvedValue({DisableStudentSpace:a}),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!0),expect(chrome.storage.managed.get).toHaveBeenCalledTimes(2)}),it("fails closed on a managed read error, logs no raw error and permits a later retry",async()=>{chrome.storage.managed.get.mockRejectedValueOnce(new Error("private diagnostic")).mockResolvedValue({}),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!1),expect(a.error).toHaveBeenCalledWith({message:"Failed to read Student Space administrator policy"}),expect(await e.isStudentSpaceAllowedByPolicy()).toBe(!0)})});