import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff Portal | Tebara Foods',
  description: 'Invitation-only commercial operations portal for authorized Tebara Foods staff.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" dir="ltr" className="min-h-screen bg-[#F3EFF5] text-[#454955]">
      {children}
    </div>
  );
}
