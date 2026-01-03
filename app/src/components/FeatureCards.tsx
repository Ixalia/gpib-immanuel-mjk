"use client";
import { urlFor } from "@/sanity/urlFor";
import Image from "next/image";
import Link from "next/link";

interface CardItem {
    title: string;
    description: string;
    image: any;
    link: string;
}

interface FeatureCardsProps {
    cards: CardItem[];
}

export default function FeatureCards({ cards }: FeatureCardsProps) {
    // If no cards, fallback? Ideally empty array handled
    const displayCards = cards || [];

    return (
        <section className="bg-[#f4f1ea] py-24">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {displayCards.map((card, idx) => (
                    <div key={idx} className="bg-white p-8 hover:shadow-xl transition-all duration-300 group">
                        <div className="h-48 w-full md:w-3/4 bg-gray-200 mb-8 relative overflow-hidden mx-auto">
                            {card.image && (
                                <Image
                                    src={urlFor(card.image).width(400).height(300).url()}
                                    alt={card.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            )}
                        </div>
                        <div className="text-center">
                            <h3 className="text-lg font-serif uppercase tracking-widest text-gray-800 mb-4 pb-4 border-b border-gray-300 inline-block">
                                {card.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                {card.description}
                            </p>
                            <Link href={card.link || "#"} className="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                                Read More &gt;&gt;
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            {/* Middle Section CTA Overlay could go here if separate, but better in footer or its own section */}
        </section>
    );
}
