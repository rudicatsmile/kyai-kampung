import { revalidatePath, revalidateTag } from "next/cache";

export function revalidatePublicSermons() {
  revalidateTag("sermons");
  revalidateTag("home-settings");
  revalidatePath("/");
  revalidatePath("/ceramah");
  revalidatePath("/playlist");
  revalidatePath("/sitemap.xml");
}

export function revalidatePublicEvents() {
  revalidateTag("events");
  revalidatePath("/");
  revalidatePath("/jadwal");
}

export function revalidatePublicArticles() {
  revalidateTag("articles");
  revalidatePath("/");
  revalidatePath("/artikel");
  revalidatePath("/sitemap.xml");
}

export function revalidatePublicGallery() {
  revalidateTag("gallery");
  revalidatePath("/galeri");
}

export function revalidatePublicTestimonials() {
  revalidateTag("testimonials");
  revalidatePath("/");
  revalidatePath("/testimoni");
}

export function revalidatePublicBooks() {
  revalidateTag("books");
  revalidatePath("/", "layout");
  revalidatePath("/karya-buku");
}

export function revalidatePublicLive() {
  revalidateTag("live-status");
  revalidatePath("/", "layout");
}

export function revalidatePublicProfile() {
  revalidateTag("profile");
  revalidatePath("/profil");
  revalidatePath("/");
}

export function revalidatePublicSiteSettings() {
  revalidateTag("site-settings");
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/kontak");
  revalidatePath("/profil");
}

export function revalidatePublicHome() {
  revalidateTag("home-settings");
  revalidatePath("/");
}

export function revalidatePublicBranding() {
  revalidateTag("site-branding");
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
  revalidatePath("/manifest.webmanifest");
}
