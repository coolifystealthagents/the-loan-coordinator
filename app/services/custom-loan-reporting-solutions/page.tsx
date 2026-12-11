import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Custom Loan Reporting Solutions", "description": "The work includes development of customized loan performance reports, integration of relevant loan data and metrics.", "alternates": {"canonical": "https://theloancoordinator.com/services/custom-loan-reporting-solutions"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/custom-loan-reporting-solutions.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="custom-loan-reporting-solutions")!; return <Landing s={s}/>}
