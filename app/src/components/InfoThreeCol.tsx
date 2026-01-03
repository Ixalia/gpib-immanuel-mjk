"use client";

// Simple icon mapping or just text fallback if no icon system yet
const IconPlaceholder = () => (
    <div className="w-12 h-12 mb-4 border border-black flex items-center justify-center">
        <span className="text-xl">⚡</span>
    </div>
);

export default function InfoThreeCol({ cards }: { cards: any[] }) {
    if (!cards || cards.length === 0) return null;

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                {cards.map((card, idx) => (
                    <div key={idx} className="p-4">
                        {/* If we had actual icons, we'd switch/case based on card.iconName */}
                        <IconPlaceholder />
                        <h3 className="text-xl font-serif text-gray-800 mb-4">{card.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed font-light">
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
