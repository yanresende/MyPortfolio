import { KeyRound, ShieldCheck, type LucideIcon } from "lucide-react"

const genericIcons: Record<string, LucideIcon> = { shield: ShieldCheck, key: KeyRound }

interface SkillCardProps {
    name: string
    /** URL do logo; ou "icon:shield" / "icon:key" para um ícone genérico */
    logoUrl: string
    /** Ícones monocromáticos (pretos por padrão) que precisam ficar brancos no fundo escuro */
    mono?: boolean
}

export default function SkillCard({ name, logoUrl, mono = false }: SkillCardProps) {
    const Generic = logoUrl.startsWith("icon:") ? genericIcons[logoUrl.slice(5)] : undefined

    return (
        <div className="group flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 transition hover:border-violet-500/40 hover:bg-white/[0.07]">
            {Generic ? (
                <Generic className="h-[22px] w-[22px] text-violet-300" aria-hidden />
            ) : (
                <img
                    src={logoUrl}
                    alt={`Logo ${name}`}
                    width={22}
                    height={22}
                    loading="lazy"
                    className={`h-[22px] w-[22px] rounded-sm object-contain ${mono ? "brightness-0 invert" : ""}`}
                />
            )}
            <span className="text-sm font-medium text-white">{name}</span>
        </div>
    )
}
