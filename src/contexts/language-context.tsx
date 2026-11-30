"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Language = 'pt' | 'en'

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Dicionários de tradução
const translations = {
    pt: {
        // Navbar
        'nav.about': 'Sobre',
        'nav.projects': 'Projetos',
        'nav.videos': 'Vídeos',
        'nav.articles': 'Artigos',
        'nav.experience': 'Experiência',
        'nav.curriculum': 'Currículo',
        'nav.contact': 'Contato',
        'nav.menu': 'Menu',
        'nav.close': 'Fechar',
        'nav.profile.title': 'Software Engineer and Developer',

        // Hero Section
        'hero.badge': 'Olá, eu sou',
        'hero.description': 'Estudante de Engenharia de Software na PUC Minas e desenvolvedor full-stack. Apaixonado por programação, otimização e design de aplicações web modernas. Buscando sempre aprender e compartilhar conhecimento.',
        'hero.view.projects': 'Ver projetos',
        'hero.contact': 'Entrar em contato',
        'hero.puc.course': 'Engenharia de Software',
        'hero.ebac.role': 'Desenvolvedor FullStack Java',
        'curriculo.title': 'Currículo',
        'curriculo.description': 'Visualize ou baixe meu currículo completo.',
        'curriculo.download': 'Baixar PDF',
        'efect.typewriter.1': 'Engenheiro de Software',
        'efect.typewriter.2': 'Full Stack Java',

        // Projects Section
        'projects.title': 'Projetos',
        'projects.description': 'Meus projetos desenvolvidos durante a minha jornada:',
        'projects.view.project': 'Ver Projeto',
        'projects.view.code': 'Ver Codigo',
        'projects.about.title': 'Sobre o Projeto',
        'projects.technologies': 'Tecnologias',

        // Project Details
        'project.lumini.description': 'SaaS para escritórios de advocacia, em produção com assinatura recorrente.',
        'project.lumini.details': 'SaaS completo para escritórios de advocacia, em produção com assinatura recorrente via Stripe. Calcula prazos processuais em dias úteis pelo CPC, integra com Google Agenda e DataJud (CNJ), tem financeiro com DRE e conciliação bancária e portal do cliente. Arquitetura multi-tenant com Row Level Security no PostgreSQL, permissões por cargo, autenticação em dois fatores e trilha de auditoria. NestJS, Next.js, TypeScript, Prisma e PostgreSQL.',

        'gallery.lumini.dashboard': 'Painel com prazos urgentes, audiências e indicadores',
        'gallery.lumini.casos': 'Casos com fase, responsável e próximo prazo',
        'gallery.lumini.financeiro': 'Financeiro com faturamento, receita por área e DRE',
        'gallery.lumini.clientes': 'Cadastro de clientes PF e PJ com portal do cliente',
        'gallery.lumini.crm': 'CRM com pipeline de prospecção',

        'project.sentinela.description': 'Sistema de gestão de segurança patrimonial em produção, com app Android.',
        'project.sentinela.details': 'Sistema de gestão de segurança patrimonial em produção, com ocorrências, fichas de suspeitos, rotas de patrulha, escalas, mapa de calor, alertas automáticos, relatórios em PDF e reconhecimento facial. App Android com notificações push. Arquitetura multi-tenant com Row Level Security, autenticação em dois fatores, testes automatizados e CI/CD. Java, Spring Boot, React, PostgreSQL e Capacitor.',

        'gallery.sentinela.dashboard': 'Painel de segurança com alertas e módulos do período',
        'gallery.sentinela.mapa': 'Mapa de calor de vandalismos',
        'gallery.sentinela.suspeitos': 'Banco de suspeitos com capturas e reincidência',
        'gallery.sentinela.rotas': 'Mural de rotas e equipes por turno',
        'gallery.sentinela.ocorrencias': 'Calendário de ocorrências de vandalismo',
        'gallery.sentinela.vistorias': 'Vistorias em sites e armários',

        'project.dently.description': 'SaaS para clínicas odontológicas, com agenda, odontograma e financeiro.',
        'project.dently.details': 'SaaS para clínicas odontológicas, com agenda por dentista e sala, odontograma, planos de tratamento, convênios TISS, estoque, comissões, lembretes por WhatsApp e prontuário criptografado. Arquitetura multi-tenant com Row Level Security no PostgreSQL, permissões por cargo, autenticação em dois fatores e trilha de auditoria. NestJS, Next.js, TypeScript, Prisma e Redis. Telas com dados fictícios.',
        'gallery.dently.dashboard': 'Dashboard com agenda do dia, faturamento e alertas',
        'gallery.dently.agenda': 'Agenda semanal por dentista e consultório',
        'gallery.dently.paciente': 'Ficha do paciente com histórico, odontograma e anamnese',
        'gallery.dently.tratamentos': 'Planos de tratamento com aprovação e progresso',
        'gallery.dently.financeiro': 'Financeiro com contas a receber, caixa e despesas',
        'gallery.dently.relatorios': 'Relatórios de receita, produção e origem dos pacientes',

        'project.samuel.description': 'Portfólio para o criador de conteúdo Samuel Bola, feito para cliente.',
        'project.samuel.details': 'Site-portfólio desenvolvido para o criador de conteúdo Samuel Bola, reunindo marcas parceiras, cupons de desconto, cases de eventos, vídeos em destaque e métricas das redes sociais. Interface com animações e totalmente responsiva. Next.js, TypeScript, Tailwind CSS e Framer Motion.',

        'project.lmm-advocacia.description': 'Site institucional para a advocacia LMM.',
        'project.lmm-advocacia.details': 'Site institucional completo para a advocacia LMM apresentando os serviços, equipe e informações importantes da empresa. O site é responsivo e otimizado para uma excelente experiência do usuário em diferentes dispositivos.',
        
        // Videos Section
        'videos.title': 'Vídeos',
        'videos.description': 'Meu conteúdo produzido no YouTube:',
        'videos.youtube': 'YouTube',
        'videos.fabiana.title': 'Vídeo de apresentação - Fabiana Móveis',
        'videos.fabiana.description': 'Vídeo de apresentação do projeto Fabiana Móveis, mostrando as funcionalidades principais da aplicação desenvolvida para otimizar as rotas de entrega da empresa.',
        'videos.disneyplus-tematica.title': 'Vídeo de apresentação - Disney + Temática',
        'videos.disneyplus-tematica.description': 'Vídeo de apresentação do projeto Disney + Temática, mostrando as principais funcionalidades do desenvolvimento da landing page temática.',
        'videos.gruposcheilla.title': 'Vídeo de apresentação - Grupo Espírita Scheilla',
        'videos.gruposcheilla.description': 'Vídeo de apresentação do projeto Grupo Espírita Scheilla, detalhando as funcionalidades e o impacto do software desenvolvido para a gestão e promoção do centro espírita.',

        // Articles Section
        'articles.title': 'Artigos',
        'articles.description': 'Artigos científicos e trabalhos de pesquisa que participei:',
        'articles.view': 'Visualizar',
        'articles.pdf': 'PDF',
        'articles.open.tab': 'Abrir PDF em nova aba',
        'articles.ai.title': 'Análise da Precisão de IAs Generativas na Resolução de Equações Matemáticas',
        'articles.ai.description': 'Este trabalho investiga o desempenho de sistemas de inteligência artificial generativa na resolução de equações matemáticas, com foco em integrais de diferentes níveis de dificuldade',

        // Experience Section
        'experience.title': 'Experiência',
        'experience.description': 'Linguagens, ferramentas e plataformas que utilizo:',
        'experience.timeline.description': 'Minha trajetória profissional:',
        'experience.skills.title': 'Competências',
        'experience.repo': 'Repositório',
        'experience.group.backend': 'Back-end',
        'experience.group.frontend': 'Front-end',
        'experience.group.infra': 'Banco e infraestrutura',
        'experience.group.security': 'Segurança',
        'experience.group.mobile': 'Mobile',
        'experience.group.tools': 'Testes e ferramentas',

        // Contact Section
        'contact.title': 'Contato',
        'contact.description': 'Vamos conversar? Envie uma mensagem.',
        'contact.form.title': 'Fale comigo',
        'contact.form.description': 'Envie uma mensagem diretamente para meu email.',
        'contact.form.name': 'Seu nome',
        'contact.form.email': 'Seu e-mail',
        'contact.form.message': 'Sua mensagem',
        'contact.form.send': 'Enviar Mensagem',
        'contact.form.sending': 'Enviando...',
        'contact.form.email.link': 'ou envie por e-mail',
        'contact.social.title': 'Redes Sociais',
        'contact.social.description': 'Links diretos',
        'contact.social.instagram': 'Instagram',
        'contact.social.github': 'GitHub',
        'contact.social.linkedin': 'LinkedIn',
        'contact.social.email': 'E-mail',

        // Footer
        'footer.developer': 'Desenvolvedor Full Stack Java • Ebac',
        'footer.student': 'Engenharia de Software • PUC Minas',
        'footer.rights': 'Todos os direitos reservados.',

        // Toast Messages
        'toast.message.sent': 'Mensagem enviada com sucesso!',
        'toast.message.thanks': 'Obrigado, {name}! Entrarei em contato em breve.',
        'toast.message.thanks.default': 'Obrigado! Entrarei em contato em breve.',
        'toast.error.title': 'Erro',
        'toast.error.required.fields': 'Por favor, preencha todos os campos obrigatórios.',
        'toast.error.invalid.email': 'Por favor, insira um email válido.',
        'toast.error.send.failed': 'Erro ao enviar mensagem. Tente novamente ou use o email direto.',

        // Back to Top
        'back.to.top': 'Voltar ao topo',

        // Language Selector
        'language.portuguese': 'Português',
        'language.english': 'English',
    },
    en: {
        // Navbar
        'nav.about': 'About',
        'nav.projects': 'Projects',
        'nav.videos': 'Videos',
        'nav.articles': 'Articles',
        'nav.experience': 'Experience',
        'nav.curriculum': 'Curriculum',
        'nav.contact': 'Contact',
        'nav.menu': 'Menu',
        'nav.close': 'Close',
        'nav.profile.title': 'Software Engineer and Developer',

        // Hero Section
        'hero.badge': 'Hello, I am',
        'hero.description': 'Software Engineering student at PUC Minas and full-stack developer at EBAC. Passionate about programming, optimization and modern web application design. Always seeking to learn and share knowledge.',
        'hero.view.projects': 'View projects',
        'hero.contact': 'Get in touch',
        'hero.puc.course': 'Software Engineering',
        'hero.ebac.role': 'FullStack Developer',
        'curriculo.title': 'Resume',
        'curriculo.description': 'View or download my full resume.',
        'curriculo.download': 'Download PDF',
        'efect.typewriter.1': 'Software Engineer',
        'efect.typewriter.2': 'Full Stack Java',

        // Projects Section
        'projects.title': 'Projects',
        'projects.description': 'My projects developed during my journey:',
        'projects.view.project': 'View Project',
        'projects.view.code': 'View Code',
        'projects.about.title': 'About the Project',
        'projects.technologies': 'Technologies',

        // Project Details
        'project.lumini.description': 'SaaS for law firms, in production with recurring subscriptions.',
        'project.lumini.details': 'Full SaaS for law firms, in production with recurring subscriptions via Stripe. Calculates procedural deadlines in business days under the Brazilian Civil Procedure Code, integrates with Google Calendar and DataJud (CNJ), and includes financials with income statement, bank reconciliation and a client portal. Multi-tenant architecture with PostgreSQL Row Level Security, role-based permissions, two-factor authentication and audit trail. NestJS, Next.js, TypeScript, Prisma and PostgreSQL.',

        'gallery.lumini.dashboard': 'Dashboard with urgent deadlines, hearings and KPIs',
        'gallery.lumini.casos': 'Cases with stage, owner and next deadline',
        'gallery.lumini.financeiro': 'Financials with revenue, income by practice area and P&L',
        'gallery.lumini.clientes': 'Individual and company clients with a client portal',
        'gallery.lumini.crm': 'CRM with a prospecting pipeline',

        'project.sentinela.description': 'Property security management system in production, with an Android app.',
        'project.sentinela.details': 'Property security management system in production, with incident reports, suspect records, patrol routes, shift schedules, heat map, automatic alerts, PDF reports and facial recognition. Android app with push notifications. Multi-tenant architecture with Row Level Security, two-factor authentication, automated tests and CI/CD. Java, Spring Boot, React, PostgreSQL and Capacitor.',

        'gallery.sentinela.dashboard': 'Security dashboard with alerts and period modules',
        'gallery.sentinela.mapa': 'Vandalism heat map',
        'gallery.sentinela.suspeitos': 'Suspect records with captures and repeat offenses',
        'gallery.sentinela.rotas': 'Route board with teams per shift',
        'gallery.sentinela.ocorrencias': 'Vandalism incident calendar',
        'gallery.sentinela.vistorias': 'Site and cabinet inspections',

        'project.dently.description': 'SaaS for dental clinics, with scheduling, dental chart and financials.',
        'project.dently.details': 'SaaS for dental clinics, with scheduling by dentist and room, dental chart, treatment plans, TISS insurance billing, inventory, commissions, WhatsApp reminders and encrypted medical records. Multi-tenant architecture with PostgreSQL Row Level Security, role-based permissions, two-factor authentication and audit trail. NestJS, Next.js, TypeScript, Prisma and Redis. Screens use fictitious data.',
        'gallery.dently.dashboard': 'Dashboard with today\'s schedule, revenue and alerts',
        'gallery.dently.agenda': 'Weekly schedule by dentist and office',
        'gallery.dently.paciente': 'Patient record with history, dental chart and anamnesis',
        'gallery.dently.tratamentos': 'Treatment plans with approval and progress',
        'gallery.dently.financeiro': 'Financials with receivables, cash and expenses',
        'gallery.dently.relatorios': 'Revenue, production and patient source reports',

        'project.samuel.description': 'Portfolio for content creator Samuel Bola, built for a client.',
        'project.samuel.details': 'Portfolio website built for content creator Samuel Bola, featuring partner brands, discount coupons, event cases, featured videos and social media metrics. Animated, fully responsive interface. Next.js, TypeScript, Tailwind CSS and Framer Motion.',

        'project.lmm-advocacia.description': 'Institutional website for LMM advocacy.',
        'project.lmm-advocacia.details': 'Complete institutional website for LMM advocacy presenting the company\'s services, team and important information. The site is responsive and optimized for an excellent user experience across different devices.',

        // Videos Section
        'videos.title': 'Videos',
        'videos.description': 'My content produced on YouTube:',
        'videos.youtube': 'YouTube',
        'videos.fabiana.title': 'Presentation video - Fabiana Móveis',
        'videos.fabiana.description': 'Presentation video of the Fabiana Móveis project, showing the main functionalities of the application developed to optimize the company\'s delivery routes.',
        'videos.gnosi.title': 'Presentation video - Gnosi',
        'videos.gnosi.description': 'Presentation video of the Gnosi project, showing the main functionalities of the software development of the free online teaching and courses platform.',
        'videos.gruposcheilla.title': 'Presentation video - Grupo Espírita Scheilla',
        'videos.gruposcheilla.description': 'Presentation video of the Grupo Espírita Scheilla project, detailing the functionalities and impact of the software developed for the management and promotion of the spiritist center.',

        // Articles Section
        'articles.title': 'Articles',
        'articles.description': 'Scientific articles and research papers I participated in:',
        'articles.view': 'View',
        'articles.pdf': 'PDF',
        'articles.open.tab': 'Open PDF in new tab',
        'articles.ai.title': 'Analysis of Generative AI Accuracy in Mathematical Equation Solving',
        'articles.ai.description': 'This work investigates the performance of generative artificial intelligence systems in solving mathematical equations, focusing on integrals of different difficulty levels',

        // Experience Section
        'experience.title': 'Experience',
        'experience.description': 'Languages, tools and platforms I use:',
        'experience.timeline.description': 'My professional journey:',
        'experience.skills.title': 'Skills',
        'experience.repo': 'Repository',
        'experience.group.backend': 'Back-end',
        'experience.group.frontend': 'Front-end',
        'experience.group.infra': 'Database & infrastructure',
        'experience.group.security': 'Security',
        'experience.group.mobile': 'Mobile',
        'experience.group.tools': 'Testing & tools',

        // Contact Section
        'contact.title': 'Contact',
        'contact.description': 'Let\'s talk? Send a message.',
        'contact.form.title': 'Talk to me',
        'contact.form.description': 'Send a message directly to my email.',
        'contact.form.name': 'Your name',
        'contact.form.email': 'Your email',
        'contact.form.message': 'Your message',
        'contact.form.send': 'Send Message',
        'contact.form.sending': 'Sending...',
        'contact.form.email.link': 'or send by email',
        'contact.social.title': 'Social Networks',
        'contact.social.description': 'Direct links',
        'contact.social.instagram': 'Instagram',
        'contact.social.github': 'GitHub',
        'contact.social.linkedin': 'LinkedIn',
        'contact.social.email': 'Email',

        // Footer
        'footer.developer': 'Developer Full Stack Java • Ebac',
        'footer.student': 'Software Engineering • PUC Minas',
        'footer.rights': 'All rights reserved.',

        // Toast Messages
        'toast.message.sent': 'Message sent successfully!',
        'toast.message.thanks': 'Thank you, {name}! I\'ll get back to you soon.',
        'toast.message.thanks.default': 'Thank you! I\'ll get back to you soon.',
        'toast.error.title': 'Error',
        'toast.error.required.fields': 'Please fill in all required fields.',
        'toast.error.invalid.email': 'Please enter a valid email address.',
        'toast.error.send.failed': 'Error sending message. Please try again or use direct email.',

        // Back to Top
        'back.to.top': 'Back to top',

        // Language Selector
        'language.portuguese': 'Português',
        'language.english': 'English',
    }
}

interface LanguageProviderProps {
    children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
    const [language, setLanguageState] = useState<Language>('pt')

    useEffect(() => {
        const savedLanguage = localStorage.getItem('language') as Language
        if (savedLanguage && (savedLanguage === 'pt' || savedLanguage === 'en')) {
            setLanguageState(savedLanguage)
        }
    }, [])

    const setLanguage = (lang: Language) => {
        setLanguageState(lang)
        localStorage.setItem('language', lang)
    }

    const t = (key: string, variables?: Record<string, string>): string => {
        let translation = translations[language][key as keyof typeof translations[typeof language]] || key

        if (variables && typeof translation === 'string') {
            Object.entries(variables).forEach(([variable, value]) => {
                translation = translation.replace(`{${variable}}`, value)
            })
        }

        return translation
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}