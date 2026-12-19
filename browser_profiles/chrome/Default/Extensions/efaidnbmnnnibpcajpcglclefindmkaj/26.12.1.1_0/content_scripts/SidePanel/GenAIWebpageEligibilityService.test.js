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
const fs=require("fs"),vm=require("vm"),parser=require("@babel/parser"),storageSource=fs.readFileSync(require.resolve("../../common/local-storage.js"),"utf8"),predicateNode=parser.parse(storageSource,{sourceType:"module"}).program.body.find(e=>"FunctionDeclaration"===e.type&&"isWebpageGenAIEnabledFor"===e.id.name),isWebpageGenAIEnabledFor=vm.runInNewContext(`(${storageSource.slice(predicateNode.start,predicateNode.end)})`);describe("webpage GenAI admin eligibility",()=>{let e,t;beforeEach(()=>{t={DISABLE_GENAI_BY_ADMIN:"false",sidePanelRegistered:!0,appLocale:"en"};const o=vm.createContext({window:{location:{href:"https://example.com/article"},dcLocalStorage:{getItem:e=>t[e],isWebpageGenAIEnabled:()=>isWebpageGenAIEnabledFor(e=>t[e])}},document:{contentType:"text/html"},navigator:{userAgent:"Chrome"},chrome:{runtime:{getURL:()=>"chrome-extension://test/",sendMessage:jest.fn().mockResolvedValue({})},i18n:{getMessage:()=>"en"}},initDcLocalStorage:jest.fn().mockResolvedValue(void 0),GENAI_WEBPAGE_BLOCKLIST:[],GENAI_WEBPAGE_REGEX_BLOCKLIST:[],URL:URL});vm.runInContext(fs.readFileSync(require.resolve("./GenAIWebpageEligibilityService.js"),"utf8"),o),e=vm.runInContext("GenAIWebpageEligibilityService",o),e.isPopupOrApp=jest.fn().mockResolvedValue(!1),e.isSupportedLanguage=jest.fn().mockReturnValue(!0),e.getExplicitBlockList=jest.fn().mockResolvedValue([]),e.isPaidContent=jest.fn().mockReturnValue(!1),e.isCurrentWebPageReadable=jest.fn().mockResolvedValue(!0)}),it("keeps FAB eligible under policy so non-AI pills remain",async()=>{t.DISABLE_GENAI_BY_ADMIN="true",expect(await e.shouldShowTouchpoints()).toBe(!0),expect(await e.shouldDisableTouchpoints()).toBe(!0)}),it.each(["false",void 0])("preserves normal eligibility for policy %s",async o=>{t.DISABLE_GENAI_BY_ADMIN=o,expect(await e.shouldShowTouchpoints()).toBe(!0),expect(await e.getGenAIPageEligibility()).toBe(!0),expect(await e.shouldDisableTouchpoints()).toBe(!1)}),it.each(["egaf","enableGenAIWebpages"])("reports touchpoints disabled when %s is off",async o=>{t[o]="false",expect(await e.shouldDisableTouchpoints()).toBe(!0),expect(await e.shouldShowTouchpoints()).toBe(!0),t[o]="true",expect(await e.shouldDisableTouchpoints()).toBe(!1)}),it("allows partially enabled webpage preferences",async()=>{t.enableGenAIWebpages="indeterminate",expect(await e.shouldShowTouchpoints()).toBe(!0)})});