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
import{loggingApi as e}from"./loggingApi.js";import{readStudentSpacePolicy as t}from"./student-space-policy-reader.js";export{STUDENT_SPACE_POLICY_KEY}from"./student-space-policy-reader.js";export async function isStudentSpaceAllowedByPolicy(){return t(t=>e.error({message:t}))}export async function assertStudentSpaceAllowedByPolicy(){if(!await isStudentSpaceAllowedByPolicy())throw new Error("student_space_disabled_by_admin")}