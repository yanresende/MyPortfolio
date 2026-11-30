// src/components/cards/project-gallery.tsx
import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import type { StaticImageData } from "next/image"
import { AnimatePresence, motion, type PanInfo } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export type GallerySlide = {
    src: string | StaticImageData
    caption: string
}

interface ProjectGalleryProps {
    slides: GallerySlide[]
    title: string
}

const SWIPE_THRESHOLD = 60

export default function ProjectGallery({ slides, title }: ProjectGalleryProps) {
    const [[index, direction], setState] = useState<[number, number]>([0, 0])
    const total = slides.length

    const paginate = useCallback(
        (step: number) => {
            setState(([current]) => [(current + step + total) % total, step])
        },
        [total]
    )

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") paginate(1)
            if (e.key === "ArrowLeft") paginate(-1)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [paginate])

    const onDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x < -SWIPE_THRESHOLD) paginate(1)
        else if (info.offset.x > SWIPE_THRESHOLD) paginate(-1)
    }

    const slide = slides[index]

    return (
        <div className="space-y-3">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 p-1">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-black/40">
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={index}
                            custom={direction}
                            initial={{ x: direction >= 0 ? "100%" : "-100%", opacity: 0.4 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: direction >= 0 ? "-100%" : "100%", opacity: 0.4 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            drag={total > 1 ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.6}
                            onDragEnd={onDragEnd}
                            className="absolute inset-0 cursor-grab active:cursor-grabbing"
                        >
                            <Image
                                src={slide.src}
                                alt={`${title} — ${slide.caption}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 1200px"
                                quality={85}
                                className="pointer-events-none select-none object-cover object-top"
                                draggable={false}
                                priority={index === 0}
                            />
                        </motion.div>
                    </AnimatePresence>

                    {total > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={() => paginate(-1)}
                                aria-label="Anterior"
                                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-violet-600/80"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => paginate(1)}
                                aria-label="Próxima"
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-violet-600/80"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                            <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white/80 backdrop-blur-md">
                                {index + 1}/{total}
                            </span>
                        </>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-300">{slide.caption}</p>
                {total > 1 && (
                    <div className="flex shrink-0 gap-1.5">
                        {slides.map((s, i) => (
                            <button
                                key={s.caption + i}
                                type="button"
                                onClick={() => setState([i, i > index ? 1 : -1])}
                                aria-label={s.caption}
                                className={`h-1.5 rounded-full transition-all ${
                                    i === index ? "w-5 bg-violet-500" : "w-1.5 bg-white/30 hover:bg-white/50"
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
