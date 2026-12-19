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
import{getSurfaceId as e}from"./util.js";describe("getSurfaceId",()=>{it("keeps Extension Home as the viewer surface for Word conversion",()=>{expect(e("home-pdftoword")).toBe("home")}),it("preserves the existing Home surface for other workflows",()=>{expect(e("home-open_pdf_home")).toBe("home")}),it("maps the FAB webpage conversion source to Home",()=>{expect(e("home-webpage_to_pdf_fab")).toBe("home")}),it("preserves other surface mappings",()=>{expect(e("gdrive-edit_pdf")).toBe("gdrive")})});