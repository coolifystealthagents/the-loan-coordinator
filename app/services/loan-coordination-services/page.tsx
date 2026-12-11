import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Loan Coordination Services", "description": "The work includes comprehensive loan pipeline management, coordination between borrowers, processors, and partners.", "alternates": {"canonical": "https://theloancoordinator.com/services/loan-coordination-services"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/loan-coordination-services.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-coordination-services")!; return <Landing s={s}/>}
