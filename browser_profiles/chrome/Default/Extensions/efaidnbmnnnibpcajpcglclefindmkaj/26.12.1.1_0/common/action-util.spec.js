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
jest.mock("./util.js",()=>({getFloodgateFlag:jest.fn()})),jest.mock("./analytics.js",()=>({analytics:{event:jest.fn()}})),jest.mock("./loggingApi.js",()=>({loggingApi:{error:jest.fn()}})),jest.mock("./local-storage.js",()=>({dcLocalStorage:{getItem:jest.fn()},dcSessionStorage:{getItem:jest.fn()}})),jest.mock("./pdf-rendering-tracking.js",()=>({getSessionKey:jest.fn()})),jest.mock("../sw_modules/util.js",()=>({util:{}})),jest.mock("../content_scripts/utils/util.js",()=>({buildGdriveAuthHash:jest.fn()})),jest.mock("../sw_modules/dynamic-tab-context-manager.js",()=>({__esModule:!0,default:{getPopupContext:jest.fn()}}));const{getTabPopupContext:e}=require("./action-util.js"),{getFloodgateFlag:t}=require("./util.js"),{dcSessionStorage:o}=require("./local-storage.js"),{POPUP_CONTEXT:s}=require("./constant.js");describe("background conversion popup context",()=>{let i;beforeEach(()=>{jest.clearAllMocks(),i={items:[],count:0},o.getItem.mockImplementation(e=>"directVerbPopupState"===e?i:null),t.mockResolvedValue(!1),global.chrome={tabs:{get:jest.fn().mockResolvedValue({id:20})}}}),it.each(["word","excel","ppt","image"])("shows completed Gmail tools %s files without the separate touchpoint experiment",async t=>{i.items=[{viewerTabId:20,promotionSource:`gmail_chrome-gm_tools_${t}_to_pdf`}],expect(await e(99,"https://example.com/")).toBe(s.DIRECT_FLOW_COMPLETE)}),it("preserves the experiment gate for other touchpoints",async()=>{i.items=[{viewerTabId:20,promotionSource:"gmail_chrome"}],expect(await e(99,"https://example.com/")).toBe(s.DEFAULT),t.mockResolvedValue(!0),expect(await e(99,"https://example.com/")).toBe(s.DIRECT_FLOW_COMPLETE)}),it("preserves the notification impression limit",async()=>{i.items=[{viewerTabId:20,promotionSource:"gmail_chrome-gm_tools_ppt_to_pdf"}],i.count=2,expect(await e(99,"https://example.com/")).toBe(s.DEFAULT)})});