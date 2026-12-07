"use client";

import PortalSidebar from "@/components/layout/PortalSidebar";
import AppBackButton from "@/components/layout/AppBackButton";

type AdminShellProps = {
  children: React.ReactNode;
  user: {
    id: string;
    name: string;
    email: string;
    category: string;
    role: "USER" | "CAGS_ADMIN";
  };
};

export default function AdminShell({ children, user }: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col md:flex-row font-sans text-[#121824]">
      <PortalSidebar activeItem="none" initialUser={user} />
      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-5 -mb-3">
          <AppBackButton inline />
        </div>
        {children}
      </main>
    </div>
  );
}
