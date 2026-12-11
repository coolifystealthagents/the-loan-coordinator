import {Catalog} from './ServiceCollection';
import type { Metadata } from "next";
import Experience from "../_design/Experience.directory";
export const metadata: Metadata = {"title": "Support for every turn of the file.", "description": "Choose from our administrative services across intake, processing support, closing preparation, and post-close records. Lending judgment stays with your licensed team.", "alternates": {"canonical": "/services"}};
export default function Page(){return <><Experience services/><></></>}
