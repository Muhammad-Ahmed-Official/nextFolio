export interface IHero {
    name: string;
    title: string;
    subtitle: string;
    resume: string;
    social_links: {
        github: string;
        linkedin: string;
    },
}

export interface IExpertiseSection {
    title: string;
    skills: string[];
}

export interface IAbout {
    description: string;
    expertise: IExpertiseSection[];
}

export interface IExperience {
    title: string;
    company: string;
    period: string;
    highlights: { metric: string; text: string }[];
}

export interface IEducation {
    title: string;
    school: string;
    period: string;
}

export interface IProject {
    id: "counsel" | "cadence" | "invoice" | "droply";
    title: string;
    kind: string;
    description: string;
    points: string[];
    technologies: string[];
    image?: string;
    links: {
        live?: string;
        github?: string;
    };
}

export interface IArchiveProject {
    title: string;
    stack: string;
    live: string;
    github: string;
}

export interface ICertificate {
    title: string;
    issuer: string;
    date: string;
    image: string;
    credential?: string;
}

export interface IContact {
    email: string;
    phone: string;
    address: string;
}

export interface IProfile {
    hero: IHero;
    about: IAbout;
    experiences: IExperience[];
    education: IEducation[];
    projects: IProject[];
    archive: IArchiveProject[];
    certificates: ICertificate[];
    contact: IContact;
    year: Number;
}