import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Loan Coordination Best Practices", "description": "The work includes guidelines for effective communication among loan teams, templates and checklists for loan coordination tasks.", "alternates": {"canonical": "https://theloancoordinator.com/services/loan-coordination-best-practices"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/loan-coordination-best-practices.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-coordination-best-practices")!; return <Landing s={s}/>}
