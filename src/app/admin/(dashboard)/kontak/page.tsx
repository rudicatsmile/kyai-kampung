import { SiteSettingsTabs } from "@/components/admin/forms/site-settings-tabs";
import {
  fetchAllSocialLinksFromDb,
  fetchSiteContactFromDb,
} from "@/lib/queries";

export default async function AdminKontakPage() {
  const [initialContact, initialSocialLinks] = await Promise.all([
    fetchSiteContactFromDb(),
    fetchAllSocialLinksFromDb(),
  ]);

  return (
    <SiteSettingsTabs
      initialContact={initialContact}
      initialSocialLinks={initialSocialLinks}
    />
  );
}
