"use client";

import type { ReactNode } from "react";
import { Contour } from "@/components/ui/Contour";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RegisterInterestButton } from "@/components/interest/RegisterInterestButton";
import { siteConfig } from "@/lib/site";

const socials: Array<{ label: string; href: string; icon: ReactNode }> = [
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-[1.375rem] w-[1.375rem]">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-[1.375rem] w-[1.375rem]">
        <path d="M6.54 8.5H3.76V20.2h2.78V8.5ZM5.15 3.8A1.62 1.62 0 1 0 5.16 7a1.62 1.62 0 0 0 0-3.2ZM20.24 13.4c0-3.3-1.76-4.84-4.11-4.84-1.9 0-2.75 1.05-3.22 1.78V8.5H10.14c.04.8 0 11.7 0 11.7h2.77v-6.54c0-.35.03-.7.13-1 .28-.7.93-1.42 2.01-1.42 1.42 0 1.99 1.08 1.99 2.67v6.29h2.78V13.4Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer id="contact" className="section-y relative overflow-hidden border-t border-line bg-[#070d16]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Contour anchor="bottom-right" opacity={0.14} />
      </div>

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="max-w-md font-display text-3xl font-bold uppercase leading-none tracking-tight text-white md:text-4xl">
              Get Ticket Updates
            </h2>
            <p className="body-copy prose-width mt-5 md:mt-6">
              Be the first to hear about tickets, new experiences and everything coming to the Dublin
              Golf Show 2027.
            </p>
            <div className="mt-8 md:mt-10">
              <RegisterInterestButton>Get Ticket Updates</RegisterInterestButton>
            </div>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between lg:col-span-5 lg:justify-end lg:gap-14">
            <div>
              <p className="font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-white/40">
                Contact
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 block text-lg font-light leading-none text-white transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="sm:text-right">
              <p className="font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-white/40">
                Social
              </p>
              <ul className="mt-4 flex w-fit items-center gap-3.5 sm:justify-end">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 sm:mt-20 sm:flex-row sm:items-start sm:justify-between">
          <p className="font-display text-[14px] font-semibold uppercase tracking-[0.1em] text-white/50">
            Dublin Golf Show 2027
          </p>
          <div className="sm:text-right">
            <p className="text-[14px] font-light text-white/35">
              © {new Date().getFullYear()} Dublin Golf Show. All rights reserved.
            </p>
            <p className="mt-1 text-[14px] font-light text-white/35">
              {siteConfig.organiser.legalName}
            </p>
            <div className="mt-4 flex flex-col items-start gap-3 sm:items-end">
              <Button href={siteConfig.organiser.path} variant="ghost" size="sm">
                About the Event Organiser
              </Button>
              <Button href={siteConfig.terms.path} variant="ghost" size="sm">
                Competition Terms & Privacy
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
