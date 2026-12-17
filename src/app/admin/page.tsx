import { Metadata } from 'next';
import MechanicDashboard from '@/app/dashboard/page';

export const metadata: Metadata = {
  title: "Admin Bay Schedule & Queue Control | Mel's Workshop",
  description:
    "Live mechanic administration console for Kuya Mel to manage daily workshop appointments, customer contact triggers, and bay allocation.",
};

export default function AdminConsolePage() {
  return <MechanicDashboard />;
}
