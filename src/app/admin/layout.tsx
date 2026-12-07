import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/currentUser";
import AdminShell from "./AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "CAGS_ADMIN") {
    redirect("/dashboard?error=admin_required");
  }

  return (
    <AdminShell
      user={{
        id: user.id,
        name: user.name,
        email: user.email,
        category: user.category,
        role: user.role,
      }}
    >
      {children}
    </AdminShell>
  );
}
