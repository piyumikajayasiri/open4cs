import { getCurrentUser } from "@/lib/auth/currentUser";
import { redirect } from "next/navigation";
import AccountForm from "@/components/account/AccountForm";

export default async function AddAdministratorPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "CAGS_ADMIN") redirect("/dashboard?error=admin_required");
  return <main className="p-6"><AccountForm mode="admin" /></main>;
}
