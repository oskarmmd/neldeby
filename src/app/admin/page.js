import Admin from '@/components/admin/Admin';

export const metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Admin />;
}
