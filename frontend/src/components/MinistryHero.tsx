"use client";
import { urlFor } from "@/sanity/urlFor";
import Image from "next/image";

export default function MinistryHero({ data }: { data: any }) {
    if (!data) return null;

    return (
        <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden flex items-center justify-center text-center">
            {/* Background Media */}
            <div className="absolute inset-0 z-0">
                {data.heroVideo ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src={data.heroVideo} type="video/mp4" />
                    </video>
                ) : data.heroImage ? (
                    <Image
                        src={urlFor(data.heroImage).width(1920).height(1080).url()}
                        alt={data.name}
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                    />
                ) : (
                    <div className="w-full h-full bg-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-white text-center">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-regular tracking-wide drop-shadow-lg max-w-4xl mx-auto leading-tight">
                    {data.heroTitle || data.name}
                </h1>
            </div>
        </section>
    );
}
