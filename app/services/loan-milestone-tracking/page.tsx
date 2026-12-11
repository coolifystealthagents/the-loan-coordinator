import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Milestone Tracking", "description": "The work includes identification and documentation of critical loan milestones, regular milestone status reports.", "alternates": {"canonical": "https://theloancoordinator.com/services/loan-milestone-tracking"}, "openGraph": {"images": ["https://theloancoordinator.com/service-photos/loan-milestone-tracking.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-milestone-tracking")!; return <Landing s={s}/>}
