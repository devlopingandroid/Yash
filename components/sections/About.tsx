/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { aboutData, personalInfo, heroStats } from "@/data/portfolio-data";
import { getAssetPath } from "@/lib/asset";
import {
  Server,
  Terminal,
  Rocket,
  Briefcase,
  Cpu,
  Award,
  Code,
  Database,
  ArrowUpRight,
} from "lucide-react";

const getStatIcon = (iconName: string) => {
  const map: Record<string, React.ReactNode> = {
    Briefcase: <Briefcase className="h-5 w-5 text-accent-teal" />,
    Cpu: <Cpu className="h-5 w-5 text-accent-teal" />,
    Award: <Award className="h-5 w-5 text-accent-teal" />,
    Code: <Code className="h-5 w-5 text-accent-teal" />,
  };
  return map[iconName] ?? <Code className="h-5 w-5 text-accent-teal" />;
};

const getTraitIcon = (iconName: string) => {
  const map: Record<string, React.ReactNode> = {
    Server: <Server className="h-4 w-4 text-accent-teal" />,
    Terminal: <Terminal className="h-4 w-4 text-accent-teal" />,
    Rocket: <Rocket className="h-4 w-4 text-accent-teal" />,
    Database: <Database className="h-4 w-4 text-accent-teal" />,
  };
  return map[iconName] ?? <Code className="h-4 w-4 text-accent-teal" />;
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 sm:py-20 md:scroll-mt-28"
    >
      {/* Gradient divider at top */}
      <div
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-dark-border to-transparent"
        aria-hidden="true"
      />

      {/* Section label — matches Hero's mono style */}
      <p className="mb-8 font-sans text-xs text-muted sm:text-sm">
        <span className="text-accent-teal">{"//"}</span> About
      </p>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        {/* Left: text content */}
        <div className="flex flex-col gap-7">
          {/* Heading */}
          <h2 className="max-w-xl text-2xl font-bold leading-snug tracking-tight text-primary sm:text-3xl">
            {aboutData.heading}
          </h2>

          {/* Paragraphs */}
          <div className="space-y-4">
            {aboutData.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[36rem] text-[15px] leading-7 text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Core focus chips */}
          {aboutData.traits && aboutData.traits.length > 0 && (
            <div className="pt-1">
              <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-muted">
                What I work with
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {aboutData.traits.map((trait) => (
                  <div
                    key={trait.id}
                    className="inline-flex items-center gap-2 rounded-lg border border-dark-border bg-dark-surface/50 px-3.5 py-2.5 text-sm font-medium text-primary transition-all hover:border-accent-teal/40 hover:bg-dark-surface"
                  >
                    <span className="rounded-md bg-accent-teal/10 p-1.5">
                      {getTraitIcon(trait.iconName)}
                    </span>
                    {trait.label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: photo card */}
        <div className="flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[340px]">
            {/* Image */}
            <div className="group relative">
              <div className="aspect-[4/5] overflow-hidden rounded-xl border border-dark-border bg-dark-surface shadow-card-subtle transition-shadow duration-300 hover:shadow-teal-glow">
                <img
                  src={getAssetPath("/about.jpeg")}
                  alt={personalInfo.name}
                  className="h-full w-full object-cover object-[78%_55%] transition-transform duration-500 group-hover:scale-[1.02]"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fb = e.currentTarget.parentElement?.querySelector(
                      ".about-fallback"
                    ) as HTMLElement;
                    if (fb) fb.style.display = "flex";
                  }}
                />
                <div className="about-fallback hidden h-full flex-col items-center justify-center gap-2 text-center">
                  <span className="font-sans text-4xl font-bold text-primary">
                    YG<span className="text-accent-teal">.</span>
                  </span>
                  <span className="text-xs text-muted">
                    {personalInfo.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-dark-border bg-dark-surface/80 px-4 py-3">
              <span className="text-sm font-medium text-primary">
                {personalInfo.role} · {personalInfo.location}
              </span>
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent-teal"
              >
                Connect
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="mt-14 grid grid-cols-2 gap-3 border-t border-dark-border pt-10 sm:grid-cols-4 sm:gap-4">
        {heroStats.map((stat) => (
          <div
            key={stat.id}
            className="group flex flex-col items-start gap-1.5 rounded-xl border border-dark-border bg-dark-surface/50 p-4 transition-all hover:border-accent-teal/30 hover:bg-dark-surface sm:p-5"
          >
            <div className="rounded-lg bg-accent-teal/10 p-2 transition-transform group-hover:scale-110">
              {getStatIcon(stat.iconName)}
            </div>
            <span className="font-sans text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
              {stat.number}
            </span>
            <span className="text-xs font-medium text-muted sm:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Gradient divider at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-border to-transparent"
        aria-hidden="true"
      />
    </section>
  );
};

export default About;
