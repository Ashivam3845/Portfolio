import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconMail,
  IconWorld,
} from "@tabler/icons-react";
import type { ContactIconKey } from "@/lib/content-types";

export function ContactIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: ContactIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "mail":
      return <IconMail className={className} />;
    case "linkedin":
      return <IconBrandLinkedin className={className} />;
    case "github":
      return <IconBrandGithub className={className} />;
    case "instagram":
      return <IconBrandInstagram className={className} />;
    case "youtube":
      return <IconBrandYoutube className={className} />;
    case "x":
      return <IconBrandX className={className} />;
    default:
      return <IconWorld className={className} />;
  }
}
