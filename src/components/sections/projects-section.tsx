// src/components/sections/projects-section.tsx
import Section from "@/components/layout/section"
import Reveal from "@/components/layout/reveal"
import ProjectCard from "../cards/project-card"
import { useLanguage } from "@/contexts/language-context"
import logoLmmAdvocacia from "../../../public/projects/logo-lmm-advocacia.png"
import logoLumini from "../../../public/projects/logo-lumini.png"
import logoSentinela from "../../../public/projects/logo-sentinela.png"
import logoSamuel from "../../../public/projects/logo-samuel.png"
import type { StaticImageData } from "next/image"

type Project = {
    id: string
    title: string
    description: string
    tags: string[]
    image: string | StaticImageData
    link?: string
    github?: string
    details: string
}

interface ProjectsSectionProps {
    sectionRef: React.RefObject<HTMLElement>
}

export default function ProjectsSection({ sectionRef }: ProjectsSectionProps) {
    const { t } = useLanguage()

    const projects: Project[] = [
        {
            id: "proj-lumini",
            title: "Lumini",
            description: t('project.lumini.description'),
            tags: ["NestJS", "Next.js", "PostgreSQL"],
            image: logoLumini,
            details: t('project.lumini.details'),
            link: "https://luminiadvocacia.com.br",
        },
        {
            id: "proj-sentinela",
            title: "Sentinela",
            description: t('project.sentinela.description'),
            tags: ["Spring Boot", "React", "PostgreSQL"],
            image: logoSentinela,
            details: t('project.sentinela.details'),
            link: "https://sentinelasec.com.br",
        },
        {
            id: "proj-samuel",
            title: "Portfólio Samuel Bola",
            description: t('project.samuel.description'),
            tags: ["Next.js", "TypeScript", "Tailwind"],
            image: logoSamuel,
            details: t('project.samuel.details'),
            link: "https://portifolio-samuel.vercel.app",
            github: "https://github.com/yanresende/Portifolio_Samuel",
        },
        {
            id: "proj-lmm",
            title: "LMM Advocacia",
            description: t('project.lmm-advocacia.description'),
            tags: ["React.js", "Next.js", "TypeScript"],
            image: logoLmmAdvocacia,
            details: t('project.lmm-advocacia.details'),
            link: "https://lmmadvocacia.pro",
        },
    ]

    return (
        <Section id="projetos" ref={sectionRef}>
            <Reveal>
                <header className="mb-6">
                    <h2 className="text-3xl font-bold">{t('projects.title')}</h2>
                    <p className="text-white/70">{t('projects.description')}</p>
                </header>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((p) => (
                        <ProjectCard key={p.id} project={p} />
                    ))}
                </div>
            </Reveal>
        </Section>
    )
}
