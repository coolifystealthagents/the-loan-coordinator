import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Loan File Handoff Process", "description": "The work includes standardized loan file checklists for handoff, clear communication protocols between teams.", "alternates": {"canonical": "https://theloancoordinator.com/services/loan-file-handoff-process"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/loan-file-handoff-process.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-file-handoff-process")!; return <Landing s={s}/>}
