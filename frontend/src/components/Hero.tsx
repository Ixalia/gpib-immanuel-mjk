"use client";

import Link from "next/link";
import { urlFor } from "@/sanity/urlFor";
import Image from "next/image";

interface HeroProps {
    data: {
        title?: string;
        subtitle?: string;
        backgroundImage?: any;
        heroVideo?: string;
        ctaText?: string;
        ctaLink?: string;
    };
}

export default function Hero({ data }: HeroProps) {
    const {
        title = "BELIEVE IN THE LOVE AND SPIRIT OF THE CHURCH",
        subtitle = "AN INCLUSIVE COMMUNITY FOR ALL WHO",
        ctaText = "READ MORE",
        ctaLink = "/about",
        backgroundImage,
        heroVideo,
    } = data || {};

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background Media */}
            <div className="absolute inset-0 z-0">
                {heroVideo ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src={heroVideo} type="video/mp4" />
                    </video>
                ) : backgroundImage ? (
                    <Image
                        src={urlFor(backgroundImage).width(1920).height(1080).url()}
                        alt="Hero Background"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                    />
                ) : (
                    <div className="w-full h-full bg-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/30" /> {/* Overlay */}
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-white max-w-4xl">
                <p className="text-sm md:text-base tracking-[0.2em] font-medium uppercase mb-6 drop-shadow-md">
                    {subtitle}
                </p>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-regular leading-tight mb-12 drop-shadow-lg">
                    {title}
                </h1>

                <Link
                    href={ctaLink}
                    className="inline-block border border-white bg-transparent hover:bg-white hover:text-black text-white px-8 py-3 text-sm tracking-[0.2em] uppercase transition-all duration-300"
                >
                    {ctaText}
                </Link>
            </div>
        </section>
    );
}
