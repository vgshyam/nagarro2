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
import fs from"fs";import path from"path";import vm from"vm";import{parse}from"@babel/parser";import traverse from"@babel/traverse";const source=fs.readFileSync(path.resolve(__dirname,"embedded-pdf-touch-point.js"),"utf8"),ast=parse(source,{sourceType:"module"});let addTouchPoint;traverse(ast,{VariableDeclarator(e){"addTouchPoint"===e.node.id.name&&(addTouchPoint=source.slice(e.node.init.start,e.node.init.end))}}),it.each([[void 0,{top:10,left:20,right:40,bottom:50}],[{getBoundingClientRect:()=>({top:100,left:200})},{top:110,left:220,right:40,bottom:50}]])("sends finite touchpoint coordinates with frameElement=%p",async(e,t)=>{const o={getBoundingClientRect:()=>({top:10,left:20,right:40,bottom:50})},n={createTouchPoint:jest.fn(()=>o),document:{documentElement:{appendChild:jest.fn()}},window:{frameElement:e},sendAnalytics:jest.fn(),chrome:{runtime:{sendMessage:jest.fn()}}},i=vm.runInNewContext(`(${addTouchPoint})`,n);await i({frameId:3}),expect(n.chrome.runtime.sendMessage).toHaveBeenCalledWith({main_op:"embedded-pdf-touch-point-added",frameId:3,position:t})});