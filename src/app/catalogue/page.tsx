import { redirect } from "next/navigation";
import GemstoneCatalogue from "@/components/gemstone/GemstoneCatalogue";
import UserShell from "@/components/user/UserShell";
import { getCurrentUser } from "@/lib/auth/currentUser";

export default async function CataloguePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?callbackUrl=%2Fcatalogue");
  }

  return (
    <UserShell user={user}>
      <GemstoneCatalogue />
    </UserShell>
  );
}
