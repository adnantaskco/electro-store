export type SocialPlatform = "facebook" | "youtube" | "linkedin" | "instagram";

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLinkItem[];
}

export interface FooterSocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface FooterData {
  brandName: string;
  description: string;
  contact: {
    title: string;
    address: string;
    phone: string;
    email: string;
    helpline: string;
  };
  linkGroups: FooterLinkGroup[];
  socialTitle: string;
  socials: FooterSocialLink[];
  copyright: string;
}

/**
 * Default footer configuration.
 * Pass dynamic CMS / API footer data into <Footer data={...} /> when ready.
 */
export const FOOTER_DATA: FooterData = {
  brandName: "electromart",
  description:
    "Electro Mart Limited, founded in 1980, is a leading retailer of electronics and home appliances in Bangladesh, offering top brands like GREE, KONKA and HAIKO through a wide retail network with excellent customer service.",
  contact: {
    title: "Contact Us",
    address:
      "Noor Holdings (Level-06, 07 & 08), 33 South Avenue, Gulshan Circle-01, Dhaka-1212.",
    phone: "01755-696029",
    email: "ecommerce@electromartltd.com.bd",
    helpline: "16649, 09678333666.",
  },
  linkGroups: [
    {
      title: "Our Policies",
      links: [
        { label: "About Us", href: "#about-us" },
        { label: "Privacy Policy", href: "#privacy-policy" },
        { label: "Refund and Returns Policy", href: "#refund-policy" },
      ],
    },
    {
      title: "Get Help",
      links: [
        { label: "Contact Us", href: "#contact-us" },
        { label: "Service Request", href: "#service-request" },
      ],
    },
  ],
  socialTitle: "Follow Us",
  socials: [
    { platform: "facebook", label: "Facebook", href: "https://facebook.com" },
    { platform: "youtube", label: "YouTube", href: "https://youtube.com" },
    { platform: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
    { platform: "instagram", label: "Instagram", href: "https://instagram.com" },
  ],
  copyright: "© 2026 Electro Mart Ltd. (EML). All Rights Reserved.",
};
