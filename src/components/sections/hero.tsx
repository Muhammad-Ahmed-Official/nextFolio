"use client";

import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { profileData } from "../../../constant";
import Magnet from "../reactbits/Magnet";
import ParticleSculpture from "../particle-sculpture";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  const { subtitle, resume, social_links } = profileData.hero;

  return (
    <section id="top" className="wrap grid items-center gap-8 pt-24 pb-10 sm:pt-28 sm:pb-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <div className="enter">
        {/* On laptops the headline is set as three lines of similar length. */}
        <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.04] lg:text-5xl xl:text-[3.5rem]">
          <span className="lg:block">Software engineer </span>
          <span className="lg:block">building <span className="text-accent">AI agents</span> and </span>
          <span className="lg:block"><span className="whitespace-nowrap">full-stack</span> web apps</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted sm:mt-6 sm:text-lg">
          {subtitle} Two autonomous agents designed and shipped, from document chunking to production backends.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
          <Magnet magnetStrength={6} padding={50} innerClassName="flex flex-col">
            <Link href="#work" className="btn-solid">
              View my projects <ArrowRight className="size-4" />
            </Link>
          </Magnet>
          <a href={resume} download className="btn-line" onClick={() => trackEvent("Resume", "Download")}>
            <Download className="size-4" /> Download CV
          </a>
          <div className="flex justify-center gap-3 sm:ml-2 sm:border-l sm:border-line sm:pl-5">
            <a href={social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className="btn-line w-12 !px-0">
              <Github className="size-5" />
            </a>
            <a href={social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className="btn-line w-12 !px-0">
              <Linkedin className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="enter mx-auto w-full max-w-64 sm:max-w-md lg:mr-0" style={{ animationDelay: "150ms" }}>
        <ParticleSculpture />
      </div>
    </section>
  );
}
