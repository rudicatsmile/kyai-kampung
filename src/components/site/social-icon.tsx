import {
  Facebook,
  Globe,
  Headphones,
  Instagram,
  MessageCircle,
  Music2,
  Send,
  Share2,
  Youtube,
} from "lucide-react";
import type { SocialIconName } from "@/lib/validations/site-settings";

export function SocialIcon({
  name,
  className = "h-4 w-4",
}: {
  name: SocialIconName;
  className?: string;
}) {
  switch (name) {
    case "instagram":
      return <Instagram className={className} aria-hidden="true" />;
    case "youtube":
      return <Youtube className={className} aria-hidden="true" />;
    case "tiktok":
      return <Music2 className={className} aria-hidden="true" />;
    case "facebook":
      return <Facebook className={className} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className={className} aria-hidden="true" />;
    case "telegram":
      return <Send className={className} aria-hidden="true" />;
    case "website":
      return <Globe className={className} aria-hidden="true" />;
    case "podcast":
      return <Headphones className={className} aria-hidden="true" />;
    case "other":
    default:
      return <Share2 className={className} aria-hidden="true" />;
  }
}
