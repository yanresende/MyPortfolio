// src/components/sections/projects-section.tsx
import Section from "@/components/layout/section"
import Reveal from "@/components/layout/reveal"
import ProjectCard from "../cards/project-card"
import { useLanguage } from "@/contexts/language-context"
import logoLmmAdvocacia from "../../../public/projects/logo-lmm-advocacia.png"
import logoSamuel from "../../../public/projects/logo-samuel.png"
import type { Project } from "../cards/project-card"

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
            image: "/projects/lumini/dashboard.jpg",
            gallery: [
                { src: "/projects/lumini/dashboard.jpg", caption: t('gallery.lumini.dashboard') },
                { src: "/projects/lumini/casos.jpg", caption: t('gallery.lumini.casos') },
                { src: "/projects/lumini/financeiro.jpg", caption: t('gallery.lumini.financeiro') },
                { src: "/projects/lumini/clientes.jpg", caption: t('gallery.lumini.clientes') },
                { src: "/projects/lumini/crm.jpg", caption: t('gallery.lumini.crm') },
            ],
            details: t('project.lumini.details'),
            link: "https://luminiadvocacia.com.br",
        },
        {
            id: "proj-sentinela",
            title: "Sentinela",
            description: t('project.sentinela.description'),
            tags: ["Spring Boot", "React", "PostgreSQL"],
            image: "/projects/sentinela/dashboard.jpg",
            gallery: [
                { src: "/projects/sentinela/dashboard.jpg", caption: t('gallery.sentinela.dashboard') },
                { src: "/projects/sentinela/mapa.jpg", caption: t('gallery.sentinela.mapa') },
                { src: "/projects/sentinela/suspeitos.jpg", caption: t('gallery.sentinela.suspeitos') },
                { src: "/projects/sentinela/mural-rotas.jpg", caption: t('gallery.sentinela.rotas') },
                { src: "/projects/sentinela/ocorrencia.jpg", caption: t('gallery.sentinela.ocorrencias') },
                { src: "/projects/sentinela/vistorias.jpg", caption: t('gallery.sentinela.vistorias') },
            ],
            details: t('project.sentinela.details'),
            link: "https://sentinelasec.com.br",
        },
        {
            id: "proj-dently",
            title: "Dently",
            description: t('project.dently.description'),
            tags: ["NestJS", "Next.js", "Prisma", "Redis"],
            image: "/projects/dently/dashboard.jpg",
            gallery: [
                { src: "/projects/dently/dashboard.jpg", caption: t('gallery.dently.dashboard') },
                { src: "/projects/dently/agenda.jpg", caption: t('gallery.dently.agenda') },
                { src: "/projects/dently/paciente.jpg", caption: t('gallery.dently.paciente') },
                { src: "/projects/dently/tratamentos.jpg", caption: t('gallery.dently.tratamentos') },
                { src: "/projects/dently/financeiro.jpg", caption: t('gallery.dently.financeiro') },
                { src: "/projects/dently/relatorios.jpg", caption: t('gallery.dently.relatorios') },
            ],
            details: t('project.dently.details'),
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
