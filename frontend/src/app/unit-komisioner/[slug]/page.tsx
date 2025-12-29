import { client } from "@/sanity/client";
import { UNIT_PROFILE_QUERY } from "@/sanity/queries";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MinistryHero from "@/components/MinistryHero";
import InfoThreeCol from "@/components/InfoThreeCol";
import MinistryContent from "@/components/MinistryContent";
import GreenCTA from "@/components/GreenCTA";
import Image from "next/image";

// Helper to make title case from slug (fallback)
function formatSlugToTitle(slug: string) {
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export default async function UnitProfilePage({ params }: { params: { slug: string } }) {
    // Await params as per Next.js 15+ changes (good practice even if not strictly enforced yet)
    const { slug } = await params;

    // Fetch data from Sanity
    const unitData = await client.fetch(UNIT_PROFILE_QUERY, { slug });

    // Fallback data if Sanity is empty (allows viewing structure immediately)
    const displayData = unitData || {
        name: formatSlugToTitle(slug),
        heroTitle: `Pelayanan ${formatSlugToTitle(slug)}`,
        // No heroImage -> leads to gray placeholder
        introTitle: "Pelayanan Untuk Generasi Penerus Kerajaan-Nya",
        introQuote: "Kami menanamkan benih kebenaran sejak dini, agar anak-anak tumbuh dalam iman yang kuat dan karakter yang mulia.",
        infoCards: [
            { title: "Ibadah Hari Minggu", description: "Ibadah rutin setiap minggu pagi dengan kurikulum sinode." },
            { title: "Paduan Suara", description: "Melatih talenta bermusik dan bernyanyi bagi kemuliaan Tuhan." },
            { title: "Kegiatan Luar", description: "Retreat, Camp, dan kegiatan kebersamaan lainnya." }
        ],
        aboutTitle: `Tentang ${formatSlugToTitle(slug)}`,
        aboutText: "Pelkat (Pelayanan Kategorial) ini merupakan wadah pembinaan iman... (Isi konten ini di Sanity Studio).",
        leaders: [
            { role: "Ketua", name: "Dkn. John Doe" },
            { role: "Sekretaris", name: "Ibu Jane Doe" }
        ],
        ctaTitle: `Mari Menjadi Kakak Layan di ${formatSlugToTitle(slug)}`,
        ctaButtonText: "Hubungi Kami"
    };

    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            <MinistryHero data={displayData} />

            {/* Intro Section (Quote) */}
            <section className="py-24 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <h2 className="text-3xl font-serif text-gray-800 leading-tight">
                    {displayData.introTitle}
                </h2>
                <blockquote className="text-sm font-semibold italic text-gray-600 border-l-4 border-black pl-6">
                    &quot;{displayData.introQuote}&quot;
                </blockquote>
            </section>

            <InfoThreeCol cards={displayData.infoCards} />

            <MinistryContent data={displayData} />

            {/* Gallery Preview Loop (if any) */}
            {displayData.galleryImages && displayData.galleryImages.length > 0 && (
                <section className="py-12 bg-white container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {displayData.galleryImages.map((imgUrl: string, idx: number) => (
                            <div key={idx} className="relative h-64 w-full bg-gray-100">
                                <Image src={imgUrl} alt="Gallery" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <GreenCTA title={displayData.ctaTitle} buttonText={displayData.ctaButtonText} />

            <Footer />
        </main>
    )
}
