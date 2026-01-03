"use client";

import { client } from "@/sanity/client";
import { EVENT_DETAIL_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/urlFor";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";

// Helper to format date
const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export default function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const [event, setEvent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        client.fetch(EVENT_DETAIL_QUERY, { slug })
            .then((data) => {
                setEvent(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [slug]);

    if (loading) return <div className="min-h-screen pt-32 text-center">Loading...</div>;
    if (!event) return <div className="min-h-screen pt-32 text-center">Event not found</div>;

    const { title, date, category, liturgicalName, location, description, roster } = event;

    return (
        <div className="min-h-screen bg-white text-gray-900 pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Header */}
                <div className="mb-8 text-center">
                    <span className="inline-block bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                        {category}
                    </span>
                    {liturgicalName && (
                        <h2 className="text-lg md:text-xl font-serif text-[#D4AF37] font-bold mb-1 uppercase tracking-widest">{liturgicalName}</h2>
                    )}
                    <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 leading-tight">{title}</h1>
                    <p className="text-gray-500 text-lg flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {formatDate(date)}
                    </p>
                    <p className="text-gray-500 text-lg flex items-center justify-center gap-2 mt-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {location}
                    </p>
                </div>

                {/* Description */}
                {description && (
                    <div className="prose max-w-none mb-12 text-center text-gray-600 italic">
                        "{description}"
                    </div>
                )}

                {/* Roster Section */}
                <div className="bg-gray-50 p-8 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-serif font-bold mb-6 text-center border-b pb-4">Pelayan Bertugas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Preacher */}
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 relative">
                                {roster?.preacherRef?.foto ? (
                                    <Image src={urlFor(roster.preacherRef.foto).url()} alt="Preacher" fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-300">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-[#B8860B] font-bold">Pelayan Firman</p>
                                <p className="font-medium text-lg">
                                    {roster?.isGuestPreacher ? roster.guestPreacherName : roster?.preacherRef?.namaLengkap || "Belum Ditentukan"}
                                </p>
                            </div>
                        </div>

                        {/* Liturgos */}
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 relative">
                                {roster?.liturgos?.foto ? (
                                    <Image src={urlFor(roster.liturgos.foto).url()} alt="Liturgos" fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-300">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-[#B8860B] font-bold">Liturgos</p>
                                <p className="font-medium text-lg">{roster?.liturgos?.namaLengkap || "-"}</p>
                            </div>
                        </div>

                        {/* Pianis */}
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 relative">
                                {roster?.pianis?.foto ? (
                                    <Image src={urlFor(roster.pianis.foto).url()} alt="Pianis" fill className="object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-300">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 10l12-3" /></svg>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-[#B8860B] font-bold">Pianis / Musik</p>
                                <p className="font-medium text-lg">{roster?.pianis?.namaLengkap || "-"}</p>
                            </div>
                        </div>

                        {/* Others */}
                        {roster?.others?.map((item: any, idx: number) => (
                            <div key={idx} className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 relative">
                                    {item.person?.foto ? (
                                        <Image src={urlFor(item.person.foto).url()} alt="Other" fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-300">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-[#B8860B] font-bold">{item.role}</p>
                                    <p className="font-medium text-lg">{item.person?.namaLengkap || "-"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="inline-block border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-black hover:text-white transition-colors uppercase text-sm tracking-widest">
                        Back to Calendar
                    </Link>
                </div>
            </div>
        </div>
    );
}
