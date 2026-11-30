// src/components/sections/experience-section.tsx
import Section from "@/components/layout/section"
import Reveal from "@/components/layout/reveal"
import SkillCard from "../cards/skill-card"
import { useLanguage } from "@/contexts/language-context"
import { Briefcase, ExternalLink } from "lucide-react"

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"
const SI = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons"

type Skill = { name: string; url: string; mono?: boolean }

const skillGroups: { key: string; skills: Skill[] }[] = [
    {
        key: "experience.group.backend",
        skills: [
            { name: "Java", url: `${DEV}/java/java-original.svg` },
            { name: "Spring Boot", url: `${DEV}/spring/spring-original.svg` },
            { name: "JPA / Hibernate", url: `${DEV}/hibernate/hibernate-original.svg` },
            { name: "Node.js", url: `${DEV}/nodejs/nodejs-original.svg` },
            { name: "NestJS", url: `${DEV}/nestjs/nestjs-original.svg` },
            { name: "Prisma", url: `${DEV}/prisma/prisma-original.svg`, mono: true },
        ],
    },
    {
        key: "experience.group.frontend",
        skills: [
            { name: "React", url: `${DEV}/react/react-original.svg` },
            { name: "Next.js", url: `${SI}/nextdotjs.svg`, mono: true },
            { name: "TypeScript", url: `${DEV}/typescript/typescript-original.svg` },
            { name: "JavaScript", url: `${DEV}/javascript/javascript-original.svg` },
            { name: "Tailwind CSS", url: `${DEV}/tailwindcss/tailwindcss-original.svg` },
            { name: "Svelte", url: `${DEV}/svelte/svelte-original.svg` },
            { name: "HTML5", url: `${DEV}/html5/html5-original.svg` },
            { name: "CSS3", url: `${DEV}/css3/css3-original.svg` },
        ],
    },
    {
        key: "experience.group.infra",
        skills: [
            { name: "PostgreSQL", url: `${DEV}/postgresql/postgresql-original.svg` },
            { name: "Flyway", url: `${DEV}/flyway/flyway-original.svg` },
            { name: "Redis", url: `${DEV}/redis/redis-original.svg` },
            { name: "Docker", url: `${DEV}/docker/docker-original.svg` },
            { name: "Railway", url: `${SI}/railway.svg`, mono: true },
            { name: "GitHub Actions (CI/CD)", url: `${DEV}/githubactions/githubactions-original.svg` },
        ],
    },
    {
        key: "experience.group.security",
        skills: [
            { name: "JWT", url: `${SI}/jsonwebtokens.svg`, mono: true },
            { name: "2FA (TOTP)", url: "icon:key" },
            { name: "Row Level Security", url: `${DEV}/postgresql/postgresql-original.svg` },
            { name: "LGPD", url: "icon:shield" },
        ],
    },
    {
        key: "experience.group.mobile",
        skills: [
            { name: "Capacitor (Android)", url: `${SI}/capacitor.svg`, mono: true },
            { name: "Android", url: `${DEV}/android/android-original.svg` },
            { name: "PWA", url: `${SI}/pwa.svg`, mono: true },
        ],
    },
    {
        key: "experience.group.tools",
        skills: [
            { name: "JUnit", url: `${DEV}/junit/junit-original.svg` },
            { name: "Jest", url: `${DEV}/jest/jest-plain.svg` },
            { name: "Cypress", url: `${DEV}/cypressio/cypressio-original.svg`, mono: true },
            { name: "Git", url: `${DEV}/git/git-original.svg` },
            { name: "GitHub", url: `${SI}/github.svg`, mono: true },
            { name: "Figma", url: `${DEV}/figma/figma-original.svg` },
            { name: "Scrum", url: `${SI}/scrumalliance.svg`, mono: true },
        ],
    },
]

type Job = {
    company: string
    period: string
    context: { pt: string; en: string }
    role: { pt: string; en: string }
    bullets: { pt: string[]; en: string[] }
    stack: string[]
    link?: string
    current?: boolean
}

const jobs: Job[] = [
    {
        company: "Autônomo",
        period: "02/2026 — atual",
        current: true,
        context: { pt: "Sistemas SaaS desenvolvidos de ponta a ponta", en: "Self-employed · End-to-end SaaS products" },
        role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
        bullets: {
            pt: [
                "Sentinela: gestão de segurança patrimonial em produção, com ocorrências, fichas de suspeitos, rotas, escalas, mapa de calor, alertas automáticos, relatórios em PDF, reconhecimento facial e app Android com push.",
                "Lumini: SaaS para escritórios de advocacia em produção, com assinatura via Stripe, prazos processuais pelo CPC, integração com Google Agenda e DataJud (CNJ), financeiro com DRE e portal do cliente.",
                "Dently: SaaS para clínicas odontológicas, com agenda, odontograma, convênios TISS, estoque, comissões, lembretes por WhatsApp e prontuário criptografado.",
                "Nos três: arquitetura multi-tenant com Row Level Security, permissões por cargo, 2FA, trilha de auditoria, testes automatizados, CI/CD e deploy no Railway.",
            ],
            en: [
                "Sentinela: property security management in production, with incidents, suspect records, patrol routes, shifts, heat map, automatic alerts, PDF reports, facial recognition and an Android app with push notifications.",
                "Lumini: SaaS for law firms in production, with Stripe subscriptions, procedural deadlines under the Civil Procedure Code, Google Calendar and DataJud (CNJ) integrations, financials with P&L and a client portal.",
                "Dently: SaaS for dental clinics, with scheduling, dental chart, TISS insurance billing, inventory, commissions, WhatsApp reminders and encrypted medical records.",
                "Across all three: multi-tenant architecture with Row Level Security, role-based permissions, 2FA, audit trail, automated tests, CI/CD and deployment on Railway.",
            ],
        },
        stack: ["Java", "Spring Boot", "NestJS", "Next.js", "React", "PostgreSQL", "Prisma"],
    },
    {
        company: "NCH Corporation",
        period: "07/2024 — 12/2025",
        context: { pt: "Multinacional · Projeto de Extensão PUC Minas", en: "Multinational · PUC Minas extension project" },
        role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
        bullets: {
            pt: [
                "Desenvolvi em equipe o Aqua Vida, sistema web de gestão dos representantes de uma empresa de tratamento de água: visitas, clientes, serviços e relatórios de qualidade do atendimento.",
                "Participei de todo o ciclo com o cliente: levantamento de requisitos, casos de uso, diagrama de classes, protótipo no Figma e entregas em Scrum.",
            ],
            en: [
                "Built Aqua Vida as part of a team: a web system for managing a water treatment company's sales reps, covering visits, clients, services and service quality reports.",
                "Took part in the full cycle with the client: requirements gathering, use cases, class diagram, Figma prototype and Scrum deliveries.",
            ],
        },
        stack: ["Svelte", "TypeScript", "Drizzle", "Tailwind"],
        link: "https://github.com/ICEI-PUC-Minas-PPLES-TI/plf-es-2024-2-ti3-8966100-aqua-vida",
    },
    {
        company: "LMM e Fator Grupo",
        period: "01/2025",
        context: { pt: "Pequeno porte · Freelancer", en: "Small business · Freelance" },
        role: { pt: "Desenvolvedor Web", en: "Web Developer" },
        bullets: {
            pt: [
                "Landing page institucional para a LMM e sistema de cadastro para o Fator Grupo, com foco em usabilidade e levantamento de requisitos com o cliente.",
            ],
            en: [
                "Institutional landing page for LMM and a registration system for Fator Grupo, focused on usability and gathering requirements with the client.",
            ],
        },
        stack: ["HTML", "CSS", "JavaScript"],
    },
    {
        company: "BH Utilidades",
        period: "01/2020 — 01/2025",
        context: { pt: "Pequeno porte", en: "Small business" },
        role: { pt: "Gerente de Loja", en: "Store Manager" },
        bullets: {
            pt: ["Liderei a equipe da loja e cuidei do estoque, dos fornecedores e das vendas pelo sistema da empresa."],
            en: ["Led the store team and managed inventory, suppliers and sales through the company's system."],
        },
        stack: [],
    },
]

interface ExperienceSectionProps {
    sectionRef: React.RefObject<HTMLElement>
}

export default function ExperienceSection({ sectionRef }: ExperienceSectionProps) {
    const { t, language } = useLanguage()
    const lang: "pt" | "en" = language === "en" ? "en" : "pt"

    return (
        <Section id="experiencia" ref={sectionRef}>
            <Reveal>
                <header className="mb-8">
                    <h2 className="text-3xl font-bold">{t('experience.title')}</h2>
                    <p className="text-white/70">{t('experience.timeline.description')}</p>
                </header>

                <ol className="relative mb-14 space-y-6 border-l border-white/10 pl-6 sm:pl-8">
                    {jobs.map((job) => (
                        <li key={job.company} className="relative">
                            <span
                                className={`absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[41px] ${
                                    job.current ? "border-violet-400 bg-violet-500 shadow-[0_0_12px] shadow-violet-500/60" : "border-white/30 bg-slate-900"
                                }`}
                            />
                            <div className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-violet-500/30">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{job.role[lang]}</h3>
                                        <p className="flex items-center gap-1.5 text-sm text-violet-300">
                                            <Briefcase className="h-3.5 w-3.5" />
                                            {lang === "en" && job.company === "Autônomo" ? "Self-employed" : job.company}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                                        {lang === "en" ? job.period.replace("atual", "present") : job.period}
                                    </span>
                                </div>
                                <p className="mt-1 text-xs italic text-white/50">{job.context[lang]}</p>
                                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300 marker:text-violet-400">
                                    {job.bullets[lang].map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                                {(job.stack.length > 0 || job.link) && (
                                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                                        {job.stack.map((s) => (
                                            <span key={s} className="rounded bg-violet-600/30 px-2 py-0.5 text-xs text-violet-100">
                                                {s}
                                            </span>
                                        ))}
                                        {job.link && (
                                            <a
                                                href={job.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="ml-auto inline-flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
                                            >
                                                {t('experience.repo')} <ExternalLink className="h-3 w-3" />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>

                <header className="mb-6">
                    <h3 className="text-2xl font-bold">{t('experience.skills.title')}</h3>
                    <p className="text-white/70">{t('experience.description')}</p>
                </header>
                <div className="grid gap-6 md:grid-cols-2">
                    {skillGroups.map((g) => (
                        <div key={g.key}>
                            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-violet-300">{t(g.key)}</h4>
                            <div className="flex flex-wrap gap-2">
                                {g.skills.map((s) => (
                                    <SkillCard key={s.name} name={s.name} logoUrl={s.url} mono={s.mono} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Reveal>
        </Section>
    )
}
