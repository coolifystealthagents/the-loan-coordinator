"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/processor-workflow-support", "/services/post-close-file-support", "/services/loan-intake-administration", "/services/document-request-support", "/services/partner-update-support", "/services/loan-pipeline-coordination", "/services/closing-coordination-support", "/services/borrower-communication-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
