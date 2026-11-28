import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import {
  FOOTER_DATA,
  type FooterData,
  type SocialPlatform,
} from "@/lib/footer-data";

interface FooterProps {
  /** Pass dynamic footer data from a Server Component / API / CMS when ready */
  data?: FooterData;
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const cls = "size-5";

  switch (platform) {
    case "facebook":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-1.56 19.88v-6.98H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.25.2 2.25.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.9h-2.33v6.98A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export default function Footer({ data = FOOTER_DATA }: FooterProps) {
  return (
    <footer className="w-full bg-black text-zinc-300">
      <div className="container mx-auto px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
            >
              <span className="flex size-7 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-500/20 text-sm font-extrabold text-white">
                e
              </span>
              <span className="text-xl font-bold tracking-tight lowercase">
                {data.brandName}
              </span>
            </Link>
            <p className="mt-4 text-[13.5px] leading-relaxed text-zinc-300/90">
              {data.description}
            </p>
          </div>

          {/* Contact Us */}
          <div id="contact-us" className="scroll-mt-24 lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">
              {data.contact.title}
            </h3>
            <div className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-zinc-300/90">
              <p>
                <span className="font-semibold text-white">Address:</span>{" "}
                {data.contact.address}
              </p>
              <p>
                <span className="font-semibold text-white">Phone:</span>{" "}
                <a
                  href={`tel:${data.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-sky-400"
                >
                  {data.contact.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Mail:</span>{" "}
                <a
                  href={`mailto:${data.contact.email}`}
                  className="break-all transition-colors hover:text-sky-400"
                >
                  {data.contact.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Service Helpline:</span>{" "}
                <a
                  href={`tel:${data.contact.helpline.split(",")[0]?.trim()}`}
                  className="transition-colors hover:text-sky-400"
                >
                  {data.contact.helpline}
                </a>
              </p>
            </div>
          </div>

          {/* Policy & Help Link Columns */}
          {data.linkGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h3 className="text-sm font-bold tracking-wide text-white">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-zinc-300/90 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Follow Us */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              {data.socialTitle}
            </h3>
            <div className="mt-4 flex items-center gap-3">
              {data.socials.map((item) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-9 items-center justify-center rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-sky-400"
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="mt-12 mb-6 bg-white/25" />

        <p className="text-center text-xs text-zinc-400">{data.copyright}</p>
      </div>
    </footer>
  );
}
