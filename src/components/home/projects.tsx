"use client";
import React, { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "../ui/blur-fade";
import { data } from "../../data/data"
import { IconArrowUpRight, IconBrush, IconLink } from "@tabler/icons-react";
import { SectionHeading, headingIconClass } from "@/components/layout/section-heading";
import { motion } from "motion/react";
import { safeExternalUrl } from "@/lib/safe-url";
import { TransitionLink } from "@/components/ui/transition-link";

export default function Projects() {
    return (
        <div className="flex flex-col">
            <SectionHeading icon={<IconBrush className={headingIconClass} />}>
                Projects
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 w-full">
                {data.projects.map((item, index) => (
                    <BlurFade
                        key={item.title}
                        delay={0.04 * 12 + index * 0.05}
                        className={item.featured ? "md:col-span-2" : undefined}
                    >
                        <ProjectCard
                            href={item.href}
                            key={item.title}
                            title={item.title}
                            description={item.description}
                            dates={item.dates}
                            type={item.type}
                            tags={item.technologies}
                            image={item.image}
                            video={item.video}
                            thumbnail={item.thumbnail}
                            featured={item.featured}
                        />
                    </BlurFade>
                ))}
            </div>
            <div className="mt-8 flex justify-center">
                <TransitionLink
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    View all projects
                    <IconArrowUpRight className="h-4 w-4" />
                </TransitionLink>
            </div>
        </div>
    );
}
interface Props {
    title: string;
    href?: string;
    description: string;
    dates: string;
    type?: string;
    tags: readonly string[];
    link?: string;
    image?: string;
    video?: string;
    thumbnail?: string;
    featured?: boolean;
    links?: readonly {
        icon: React.ReactNode;
        type: string;
        href: string;
    }[];
    className?: string;
}

export function ProjectCard({ title, href, description, dates, type, tags, link, image, video, thumbnail, featured, links }: Props) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !window.matchMedia("(pointer: fine)").matches
        ) return;
        el.style.transition = "transform 80ms linear";
        el.style.transform = `perspective(900px) rotateX(${(py - 0.5) * -8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-4px)`;
    };

    const resetTilt = () => {
        const el = cardRef.current;
        if (!el) return;
        el.style.transition = "transform 500ms ease";
        el.style.transform = "";
    };

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleVideoPlaying = () => {
            setIsVideoPlaying(true);
        };

        video.addEventListener("playing", handleVideoPlaying);

        // Explicitly try to play the video
        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    // Video started playing successfully
                    setIsVideoPlaying(true);
                })
                .catch((error) => {
                    // Autoplay was prevented, show video anyway after a short delay
                    console.log("Autoplay prevented:", error);
                    setTimeout(() => {
                        setIsVideoPlaying(true);
                    }, 500);
                });
        }

        // Fallback: show video after 3 seconds if event doesn't fire
        const fallbackTimer = setTimeout(() => {
            setIsVideoPlaying(true);
        }, 3000);

        return () => {
            video.removeEventListener("playing", handleVideoPlaying);
            clearTimeout(fallbackTimer);
        };
    }, []);

    const safeHref = safeExternalUrl(href);
    const hasLink = Boolean(safeHref && safeHref !== "#");
    const hasSubLinks = Boolean(links && links.length > 0);

    const cardBody = (
            <Card
                ref={cardRef}
                onMouseMove={tilt}
                onMouseLeave={resetTilt}
                className={
                    "relative flex flex-col overflow-hidden border border-zinc-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-indigo-400/55 hover:shadow-[0_20px_50px_-14px_rgba(30,41,59,0.14)] dark:border-border/70 dark:bg-card/85 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/30 dark:hover:shadow-[0_24px_60px_rgba(120,60,220,0.18)] h-full will-change-transform transition-all duration-300"
                }
            >
                <div
                    aria-hidden
                    className="hidden dark:block pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                        background:
                            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,196,92,0.16), transparent 42%)",
                    }}
                />
                <div
                    aria-hidden
                    className="dark:hidden pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                        background:
                            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(79,70,229,0.06), transparent 46%)",
                    }}
                />
                <div className={`relative overflow-hidden bg-muted ${featured ? "h-48 sm:h-72" : "h-48 sm:h-56"}`}>
                    {/* Thumbnail - Shows immediately, stays blurred until video plays */}
                    {video && thumbnail && (
                        <div className="absolute top-0 left-0 w-full h-full blur-sm scale-105">
                            <Image
                                src={thumbnail}
                                alt={title}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-top"
                            />
                        </div>
                    )}
                    {/* Video - Fades in on top when playing */}
                    {video && (
                        <motion.video
                            ref={videoRef}
                            src={video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isVideoPlaying ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="pointer-events-none absolute top-0 left-0 w-full h-full object-cover object-top z-10"
                        />
                    )}
                    {/* Static Image fallback */}
                    {!video && image && (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            sizes={featured ? "(max-width: 768px) 100vw, 100vw" : "(max-width: 768px) 100vw, 50vw"}
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                    )}
                    {/* Subtle bottom vignette for crisp title transition */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent z-10"
                    />
                    {/* Link Icon (only when project has a real destination) */}
                    {hasLink && (
                        <div className="absolute top-2.5 right-2.5 bg-black/35 backdrop-blur-sm text-white rounded-full p-1.5 z-20 sm:opacity-0 sm:group-hover:opacity-100 opacity-100 transition-opacity duration-300">
                            <IconLink className="h-4 w-4" />
                        </div>
                    )}
                    {/* Date / Type pill */}
                    {(type || dates) && (
                        <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-zinc-100 backdrop-blur-md">
                            {type && <span>{type}</span>}
                            {type && dates && <span className="text-amber-300/80">·</span>}
                            {dates && <span className="text-zinc-300">{dates}</span>}
                        </div>
                    )}
                </div>
                <CardHeader className="px-4 pt-3 pb-1">
                    <div className="space-y-1">
                        <CardTitle className="mt-1 text-base tracking-tight">{title}</CardTitle>
                        <div className="hidden text-xs underline print:visible">
                            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
                        </div>
                        <div className="prose max-w-full text-pretty text-sm mt-1.5 text-muted-foreground dark:prose-invert">
                            {description}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="mt-auto flex flex-col px-4 pt-2">
                    {tags && tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                            {tags?.map((tag) => (
                                <Badge
                                    className="px-2 py-0.5 text-[11px] font-medium"
                                    variant="secondary"
                                    key={tag}
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    )}
                </CardContent>
                <CardFooter className="px-4 pb-3 pt-1">
                    {links && links.length > 0 && (
                        <div className="flex flex-row flex-wrap items-start gap-1">
                            {links.map((itemLink, idx) => (
                                <Link
                                    href={safeExternalUrl(itemLink?.href)}
                                    key={idx}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Badge className="flex gap-2 text-[12px]">
                                        {itemLink.icon}
                                        {itemLink.type}
                                    </Badge>
                                </Link>
                            ))}
                        </div>
                    )}
                </CardFooter>
            </Card>
    );

    if (hasLink && !hasSubLinks) {
        const isExternal = safeHref.startsWith("http");
        return (
            <Link
                href={safeHref}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="block h-full group"
            >
                {cardBody}
            </Link>
        );
    }

    return <div className="block h-full group">{cardBody}</div>;
}