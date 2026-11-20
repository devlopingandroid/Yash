"use client";

import React from "react";
import { navLinks, personalInfo, footerData } from "@/data/portfolio-data";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const socialLinks = [
  { label: "GitHub", href: personalInfo.socialLinks.github, Icon: FaGithub },
  { label: "LinkedIn", href: personalInfo.socialLinks.linkedin, Icon: FaLinkedin },
  ...(personalInfo.socialLinks.leetcode
    ? [{ label: "LeetCode", href: personalInfo.socialLinks.leetcode, Icon: SiLeetcode }]
    : []),
  { label: "X", href: personalInfo.socialLinks.twitter, Icon: FaXTwitter },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const sectionIds = new Set(navLinks.map((link) => link.sectionId));
  const socialUrls = new Set(socialLinks.map((link) => link.href));
  const linkColumns = footerData.columns
    .filter((column) => column.title !== "Legal")
    .map((column) => ({
      ...column,
      links: column.links.filter((link) => {
        if (socialUrls.has(link.href)) return false;
        if (link.href.startsWith("#")) return sectionIds.has(link.href.slice(1));
        return true;
      }),
    }))
    .filter((column) => column.links.length > 0);

  return (
    <footer className="mt-16 border-t border-dark-border bg-dark-bg text-muted sm:mt-20">
      <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12 lg:py-12">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <a
            href="#home"
            className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
          >
            <span className="block text-base font-semibold tracking-tight text-primary">{personalInfo.name}</span>
            <span className="mt-0.5 block text-sm text-muted">{personalInfo.role} · {personalInfo.location}</span>
          </a>
          <ul className="flex flex-wrap gap-2" aria-label="Social profiles">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile (opens in a new tab)`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-md border border-dark-border px-3 text-sm text-muted transition-colors hover:border-accent-teal/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {linkColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{column.title}</h2>
            <ul className="space-y-2">
              {column.links.map((link) => {
                const external = /^https?:\/\//i.test(link.href);
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex min-h-8 items-center gap-1 text-sm transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
                    >
                      {link.label}
                      {external && <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-dark-border py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {personalInfo.name}. All rights reserved.</p>
        <a
          href="#home"
          className="inline-flex min-h-9 items-center gap-1.5 self-start font-medium text-primary transition-colors hover:text-accent-teal focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal sm:self-auto"
        >
          Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
