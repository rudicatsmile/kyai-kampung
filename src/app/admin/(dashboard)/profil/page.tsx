import { ProfileEditorTabs } from "@/components/admin/forms/profile-editor-tabs";
import { fetchProfileFromDb } from "@/lib/queries";

export default async function AdminProfilPage() {
  const initialData = await fetchProfileFromDb();
  return <ProfileEditorTabs initialData={initialData} />;
}
