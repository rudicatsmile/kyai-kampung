import { HomeSettingsTabs } from "@/components/admin/forms/site-home-tabs";
import {
  fetchAdminSermonOptions,
  fetchHomeSettingsFromDb,
} from "@/lib/queries";

export default async function AdminBerandaPage() {
  const [initialSettings, sermonOptions] = await Promise.all([
    fetchHomeSettingsFromDb(),
    fetchAdminSermonOptions(),
  ]);

  return (
    <HomeSettingsTabs
      initialSettings={initialSettings}
      sermonOptions={sermonOptions}
    />
  );
}
