import GemstoneGuideView from "@/components/guide/GemstoneGuideView";
import { getCurrentUser } from "@/lib/auth/currentUser";

export const dynamic = "force-dynamic";

export default async function GemstoneGuidePage() {
  const user = await getCurrentUser();
  return <GemstoneGuideView showPortalSidebar={Boolean(user)} />;
}
