import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/currentUser";
import type { UserIdentity } from "@/components/user/UserShell";
export async function requireEvaluationUser(): Promise<UserIdentity> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return { id: user.id, name: user.name || "User", email: user.email || "", role: user.role, category: user.category };
}
