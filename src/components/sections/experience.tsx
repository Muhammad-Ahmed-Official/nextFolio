"use client";

import { profileData } from "../../../constant";
import { useSectionTracking } from "@/hooks/useSectionTracking";

export default function Experience() {
  const sectionRef = useSectionTracking("Experience Section");

  return (
    <section id="experience" ref={sectionRef} className="section">
      <div className="wrap">
        <h2 className="h2">Work experience</h2>
        {profileData.experiences.map((job) => (
          <article key={job.company} className="mt-8 grid gap-4 sm:mt-12 sm:gap-8 lg:grid-cols-[1fr_2.4fr]">
            <div>
              <h3 className="font-display text-2xl font-semibold">{job.title}</h3>
              <p className="mt-1">{job.company}</p>
              <p className="font-mono text-sm text-muted">{job.period}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
              {job.highlights.map((item) => (
                <li key={item.text} className="grid grid-cols-[4rem_1fr] gap-3 border-t border-line pt-3 sm:block sm:border-t-2 sm:border-ink sm:pt-4">
                  <p className="font-display text-2xl font-semibold text-accent sm:text-4xl">{item.metric}</p>
                  <p className="text-sm text-muted sm:mt-2 sm:text-base">{item.text}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
