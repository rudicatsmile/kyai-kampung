import { SiteBrandingForm } from "@/components/admin/forms/site-branding-form";
import { fetchSiteBrandingFromDb } from "@/lib/queries";

export default async function AdminIdentitasPage() {
  const initialData = await fetchSiteBrandingFromDb();
  return <SiteBrandingForm initialData={initialData} />;
}
