import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Document Management", "description": "The work includes centralized document storage system, secure access controls and encryption.", "alternates": {"canonical": "https://theloancoordinator.com/services/mortgage-document-management"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/mortgage-document-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="mortgage-document-management")!; return <Landing s={s}/>}
