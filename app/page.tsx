import type { Metadata } from "next";
import Experience from "./_design/Experience";
export const metadata: Metadata = {"title": "Loan coordination support", "description": "Loan coordination for the documents, reminders, pipeline updates, and handoffs that keep your team moving. Clear files. Considered follow-up. A named owner for what happens next.", "alternates": {"canonical": "/"}};
export default function Page(){return <><span hidden data-typography-page="home" /><Experience/></>}
