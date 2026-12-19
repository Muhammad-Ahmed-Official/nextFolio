"use client";

import { profileData } from "../../../constant";
import { useSectionTracking } from "@/hooks/useSectionTracking";

export default function Skills() {
  const sectionRef = useSectionTracking("Skills Section");

  return (
    <section id="skills" ref={sectionRef} className="section">
      <div className="wrap">
        <h2 className="h2">Skills and education</h2>
        <p className="mt-4 max-w-2xl text-base text-muted sm:mt-5 sm:text-lg">{profileData.about.description}</p>

        <dl className="mt-8 divide-y sm:mt-12 divide-line border-y border-line">
          {profileData.about.expertise.map((group) => (
            <div key={group.title} className="grid gap-3 py-4 md:py-5 md:grid-cols-[1fr_2.4fr]">
              <dt className="font-display text-lg font-semibold md:text-xl">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip">{skill}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 grid gap-3 sm:mt-12 md:grid-cols-2 md:gap-6">
          {profileData.education.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-1">{item.school}</p>
              <p className="font-mono text-sm text-muted">{item.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
