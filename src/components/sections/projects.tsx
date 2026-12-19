"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Github } from "lucide-react";
import { profileData } from "../../../constant";
import { IProject } from "../../../types";
import SpotlightCard from "../reactbits/SpotlightCard";
import { DroplyGraph } from "../pipelines";
import AgentFilm from "../agent-film";
import { trackEvent } from "@/lib/analytics";
import { useSectionTracking } from "@/hooks/useSectionTracking";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Details({ project }: { project: IProject }) {
  const { live, github } = project.links;
  return (
    <div>
      <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
      <p className="mt-1 text-accent">{project.kind}</p>
      <p className="mt-3 text-base sm:mt-4 sm:text-lg">{project.description}</p>
      <ul className="mt-4 space-y-3 text-sm text-muted sm:mt-5 sm:text-base">
        {project.points.map((point) => (
          <li key={point} className="border-l-2 border-line pl-4">{point}</li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
        {project.technologies.map((tech) => (
          <li key={tech} className="chip">{tech}</li>
        ))}
      </ul>
      {(live || github) && (
        <div className="mt-4 flex flex-wrap gap-6">
          {live && (
            <a href={live} {...external} className="link" onClick={() => trackEvent("Project Link", "Click - Live Demo", project.title)}>
              Open {project.title} <ArrowUpRight className="size-4" />
            </a>
          )}
          {github && (
            <a href={github} {...external} className="link" onClick={() => trackEvent("Project Link", "Click - GitHub", project.title)}>
              <Github className="size-4" /> Read the code
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function Visual({ project }: { project: IProject }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} interface`}
        width={900}
        height={650}
        sizes="(min-width: 1024px) 34rem, 100vw"
        className="h-auto w-full rounded-2xl"
      />
    );
  }
  if (project.id === "droply") return <DroplyGraph />;
  return (
    <div className="mx-auto w-full max-w-[17rem] sm:max-w-[21rem]">
      <AgentFilm agent={project.id === "cadence" ? "cadence" : "counsel"} />
    </div>
  );
}

export default function Projects() {
  const sectionRef = useSectionTracking("Project Section");
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // The theme is unknown on the server, so start from light to keep hydration stable.
  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light";

  return (
    <section id="work" ref={sectionRef} className="section">
      <div className="wrap">
        <h2 className="h2 max-w-2xl">Projects with the engineering behind them</h2>
        <div className="mt-8 space-y-4 sm:mt-12 sm:space-y-6">
          {profileData.projects.map((project, i) => (
            <SpotlightCard
              key={project.id}
              theme={theme}
              spotlightColor="#ff7a45"
              spotlightSize={420}
              className="!p-5 sm:!p-10"
              style={{ "--spotlight-card-surface": "var(--surface)", "--spotlight-card-border": "var(--line)" } as React.CSSProperties}
            >
              <article className="grid items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-14">
                <Details project={project} />
                <div className={i % 2 ? "lg:order-first" : ""}>
                  <Visual project={project} />
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>

        <h3 className="mt-12 font-display sm:mt-20 text-2xl font-semibold">Earlier projects</h3>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {profileData.archive.map((item) => (
            <li key={item.title} className="grid grid-cols-[1fr_auto] items-center gap-x-6 py-3 sm:grid-cols-[11rem_1fr_auto]">
              <span className="font-medium">{item.title}</span>
              <span className="row-start-2 text-muted sm:row-start-auto">{item.stack}</span>
              <span className="col-start-2 row-span-2 row-start-1 flex gap-5 sm:col-start-3 sm:row-span-1">
                <a href={item.live} {...external} className="link" aria-label={`Open ${item.title}`}>Open <ArrowUpRight className="size-4" /></a>
                <a href={item.github} {...external} className="link" aria-label={`${item.title} code on GitHub`}>Code</a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
