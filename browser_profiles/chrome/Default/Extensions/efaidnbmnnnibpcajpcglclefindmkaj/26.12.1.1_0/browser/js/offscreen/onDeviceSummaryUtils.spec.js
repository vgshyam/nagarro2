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
import{checkOnDeviceSummaryDocumentEligibility as e,getOnDeviceSummaryMaxPages as t,getOnDeviceSummarySettings as i,getOS as o,ON_DEVICE_SUMMARY_PROMPT_V1_SETTINGS as n}from"./onDeviceSummaryUtils.js";const s="abcdefghijklmnopqrstuvwxyz ".repeat(4),a={numPages:600,fileSize:104857600,isPortfolio:!1},c=(t={},i=s)=>e({text:i,documentInfo:{...a,...t}});describe("checkOnDeviceSummaryDocumentEligibility",()=>{it("accepts a document at the page and size limits with enough content",()=>{expect(c()).toEqual({eligible:!0})}),it.each([["a portfolio",{isPortfolio:!0},s,"PORTFOLIO_FILE_NOT_SUPPORTED"],["over the page limit",{numPages:601},s,"PAGE_LIMIT_EXCEEDED"],["over the size limit",{fileSize:104857601},s,"FILE_SIZE_LIMIT_EXCEEDED"],["shorter than 100 characters",{},"a".repeat(99),"DISQUALIFIED_INSUFFICIENT_CONTENT"],["made of too few distinct characters",{},"ab".repeat(100),"DISQUALIFIED_INSUFFICIENT_CONTENT"]])("rejects a document that is %s",(e,t,i,o)=>{expect(c(t,i)).toEqual({eligible:!1,reason:o})}),it("checks portfolio before the page and size limits",()=>{expect(c({isPortfolio:!0,numPages:601,fileSize:104857601}).reason).toBe("PORTFOLIO_FILE_NOT_SUPPORTED")}),it.each([["text is missing",{text:void 0,documentInfo:a}],["document info is missing",{text:s,documentInfo:void 0}],["file size is missing",{text:s,documentInfo:{...a,fileSize:void 0}}],["file size is zero",{text:s,documentInfo:{...a,fileSize:0}}],["page count is not an integer",{text:s,documentInfo:{...a,numPages:1.5}}],["page count is zero",{text:s,documentInfo:{...a,numPages:0}}],["portfolio flag is not boolean",{text:s,documentInfo:{...a,isPortfolio:"no"}}]])("throws when the %s",(t,i)=>{expect(()=>e(i)).toThrow("On-device summary document eligibility inputs unavailable")})}),describe("getOnDeviceSummarySettings",()=>{const e=e=>{jest.replaceProperty(global,"navigator",{userAgent:e})};afterEach(()=>{jest.restoreAllMocks()}),it.each([["Windows","Mozilla/5.0 (Windows NT 10.0; Win64; x64)","windows"],["Mac","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)","mac"],["another OS","Mozilla/5.0 (X11; Linux x86_64)","default"]])("returns the %s settings",async(o,s,a)=>{e(s),await expect(i()).resolves.toBe(n[a]),expect(t()).toBe(n[a].maxPages)}),it("reports other for an unknown OS",()=>{e("Mozilla/5.0 (X11; Linux x86_64)"),expect(o()).toBe("other")})});