import ServiceOverview from "./ServiceOverview";
import type { Metadata } from "next";
import {People} from "../_design/Experience.directory";

export const metadata: Metadata = {"title": "Support for every turn of the file.", "description": "Choose from our administrative services across intake, processing support, closing preparation, and post-close records. Lending judgment stays with your licensed team.", "alternates": {"canonical": "/services"}};

export default function ServicesPage() {
  return <><span hidden data-typography-page="services" /><ServiceOverview extra={<div className="ad-page ad-loan"><People/></div>}/></>;
}
