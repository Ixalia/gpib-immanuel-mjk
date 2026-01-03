"use client";

export default function MinistryContent({ data }: { data: any }) {
    if (!data) return null;

    return (
        <section className="py-24 bg-[#fafafa]">
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Column: About */}
                <div>
                    <h2 className="text-2xl font-serif text-gray-800 mb-8">{data.aboutTitle || `Tentang ${data.name}`}</h2>
                    <div className="prose prose-sm text-gray-600 leading-relaxed text-left whitespace-pre-wrap font-light">
                        {data.aboutText || "Deskripsi belum tersedia."}
                    </div>
                </div>

                {/* Right Column: Leaders */}
                <div>
                    <h2 className="text-2xl font-serif text-gray-800 mb-8 border-b pb-4">{data.leaderTitle || "Pengurus"}</h2>

                    <div className="space-y-6">
                        {data.leaders?.map((leader: any, idx: number) => (
                            <div key={idx} className="flex justify-between items-end border-b border-gray-200 pb-2">
                                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">{leader.role}</span>
                                <span className="text-sm text-gray-800 font-serif">{leader.name}</span>
                            </div>
                        ))}
                        {(!data.leaders || data.leaders.length === 0) && (
                            <p className="text-sm text-gray-500 italic">Belum ada data pengurus.</p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
