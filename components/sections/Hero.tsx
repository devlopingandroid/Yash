/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "@/data/portfolio-data";

const profiles = [
  { label: "GitHub", href: personalInfo.socialLinks.github, Icon: FaGithub },
  { label: "LinkedIn", href: personalInfo.socialLinks.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", href: personalInfo.socialLinks.leetcode, Icon: SiLeetcode },
  { label: "X", href: personalInfo.socialLinks.twitter, Icon: FaXTwitter },
];

export const Hero: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-4 focus-visible:ring-offset-dark-bg";

  return (
    <section id="home" aria-labelledby="home-heading" className="relative flex min-h-[calc(100svh-68px)] scroll-mt-20 items-center border-b border-dark-border py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-10 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:gap-16">
        <div className="max-w-2xl">
          <p className="mb-6 font-mono text-xs text-muted sm:text-sm">
            <span className="text-accent-teal">{"//"}</span> {personalInfo.role} · {personalInfo.location}
          </p>
          <p className="mb-2 font-mono text-sm text-muted" aria-hidden="true">const <span className="text-primary">developer</span> =</p>
          <h1 id="home-heading" className="text-[clamp(2.25rem,4.6vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.05em] text-primary">
            <span aria-hidden="true" className="font-mono font-normal text-accent-teal">&quot;</span>{personalInfo.name}<span aria-hidden="true" className="font-mono font-normal text-accent-teal">&quot;</span><span aria-hidden="true" className="text-muted">;</span>
          </h1>
          <p className="mt-6 max-w-lg text-xl font-medium leading-relaxed tracking-tight text-primary sm:text-2xl">Backend-first full-stack engineer.<br /><span className="text-accent-teal">I build systems that ship.</span></p>
          <p className="mt-4 max-w-[32rem] text-base leading-7 text-muted">Undergrad at VIPS Delhi. I write production APIs in Spring Boot and Node.js, build React frontends on top, and have shipped real software across three internships&nbsp;&mdash; from defence platforms at DRDO to civic systems at Infosys.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-accent-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-teal-hover ${focus}`}>View projects <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href="#contact" className={`inline-flex min-h-12 items-center justify-center rounded-md border border-dark-border px-5 text-sm font-medium text-primary transition-colors hover:bg-dark-surface ${focus}`}>Get in touch</a>
          </div>
          <ul aria-label="Social profiles" className="mt-8 flex flex-wrap gap-x-5 gap-y-1">
            {profiles.filter((profile) => profile.href).map(({ label, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={`inline-flex min-h-10 items-center gap-2 rounded-sm text-sm text-muted transition-colors hover:text-primary ${focus}`}><Icon className="h-4 w-4" aria-hidden="true" /> {label}</a></li>
            ))}
          </ul>
        </div>
        <figure className="w-full max-w-[320px] justify-self-center md:max-w-[340px]">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-dark-border bg-dark-surface">
            {imageFailed ? <div className="flex h-full items-center justify-center font-mono text-5xl text-muted" aria-label={personalInfo.name}>YG<span className="text-accent-teal">.</span></div> : <img src={personalInfo.avatarUrl} alt={`Portrait of ${personalInfo.name}`} width={760} height={950} fetchPriority="high" onError={() => setImageFailed(true)} className="h-full w-full object-cover object-[50%_20%]" />}
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-dark-border bg-dark-surface/80 px-4 py-3 backdrop-blur-sm">
            <span className="text-sm font-medium text-primary">{personalInfo.name}</span>
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-9 items-center gap-2 rounded-lg bg-accent-teal px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-accent-teal/20 transition-all hover:bg-accent-teal-hover hover:shadow-md hover:shadow-accent-teal/30 hover:-translate-y-0.5 ${focus}`}>Resume <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">, opens in a new tab</span></a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
