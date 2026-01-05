"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, parseISO, isAfter } from "date-fns";
import { id } from "date-fns/locale";
import { urlFor } from "@/sanity/urlFor";

type CalendarEvent = {
    title: string;
    slug: string;
    date: string;
    category: string;
    liturgicalName?: string;
    location?: string;
    description?: string;
    tataIbadahFile?: string;
    wartaJemaatFile?: string;
    tataIbadah?: { title: string; content: string }[];
    urutanIbadah?: { nomor: number; uraian: string; referensi: string }[];
    roster?: {
        isGuestPreacher?: boolean;
        guestPreacherName?: string;
        seragam?: string;
        preacherRef?: { namaLengkap: string; foto?: string };
        liturgos?: { namaLengkap: string; foto?: string };
        pianis?: { namaLengkap: string; foto?: string };
        others?: { role: string; person: { namaLengkap: string; foto?: string } }[];
    };
};

export default function CalendarSection({ events }: { events: CalendarEvent[] }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    const monthStart = startOfWeek(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1), { weekStartsOn: 0 });
    const monthEnd = endOfWeek(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0), { weekStartsOn: 0 });

    const calendarDays = eachDayOfInterval({
        start: monthStart,
        end: monthEnd
    });


    const parseEventDate = (dateStr: string) => {
        // Remove " WIB", " WITA", " WIT" if present to avoid parse errors
        const cleanStr = dateStr.replace(/\s*WI[BTA]\s*/i, '').trim();
        return parseISO(cleanStr);
    };

    const getEventsForDay = (day: Date) => {
        return events.filter(event => isSameDay(parseEventDate(event.date), day));
    };

    const upcomingEvents = events
        .filter(event => isAfter(parseEventDate(event.date), new Date()))
        .sort((a, b) => parseEventDate(a.date).getTime() - parseEventDate(b.date).getTime())
        .slice(0, 3);

    return (
        <section className="py-20 bg-white text-gray-900 border-t border-gray-100 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="text-center md:text-left w-full md:w-auto mb-8 md:mb-0">
                        <span className="block text-[#D4AF37] font-bold tracking-[0.2em] text-sm uppercase mb-3">Jadwal & Kegiatan</span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight">Kalender Gerejawi</h2>
                    </div>
                    <div className="flex items-center space-x-4 bg-gray-50 p-2 rounded-full border border-gray-100">
                        <button onClick={prevMonth} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-md transition-all text-gray-600">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <span className="text-lg font-bold font-serif w-40 text-center select-none">
                            {format(currentDate, "MMMM yyyy", { locale: id })}
                        </span>
                        <button onClick={nextMonth} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-md transition-all text-gray-600">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Calendar Grid */}
                    <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                        <div className="grid grid-cols-7 mb-4">
                            {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map(day => (
                                <div key={day} className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-2 lg:gap-4">
                            {calendarDays.map((day, idx) => {
                                const dayEvents = getEventsForDay(day);
                                const isCurrentMonth = isSameMonth(day, currentDate);
                                const isToday = isSameDay(day, new Date());
                                const hasEvent = dayEvents.length > 0;

                                return (
                                    <div
                                        key={idx}
                                        className={`
                                            min-h-20 md:min-h-25 border rounded-lg p-2 flex flex-col items-start transition-all relative group
                                            ${isCurrentMonth ? 'bg-white border-gray-100' : 'bg-gray-50 border-transparent text-gray-300'}
                                            ${isToday ? 'ring-2 ring-[#D4AF37] ring-offset-2' : ''}
                                            ${hasEvent ? 'hover:border-[#D4AF37] cursor-pointer hover:shadow-md' : ''}
                                        `}
                                    >
                                        <span className={`text-sm font-bold mb-1 ${isToday ? 'text-[#D4AF37]' : ''}`}>{format(day, "d")}</span>
                                        <div className="flex flex-col gap-1 w-full">
                                            {dayEvents.slice(0, 2).map((evt, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedEvent(evt)}
                                                    className="w-full text-left"
                                                >
                                                    <div className={`text-[10px] leading-tight px-1.5 py-1 rounded-sm truncate opacity-90 hover:opacity-100 transition-colors ${evt.category.includes('Ibadah') ? 'bg-[#D4AF37] text-white' : 'bg-gray-900 text-white hover:bg-[#D4AF37]'}`}>
                                                        {evt.title}
                                                    </div>
                                                </button>
                                            ))}
                                            {dayEvents.length > 2 && (
                                                <Link href="/jadwal-ibadah" className="text-[10px] font-bold text-gray-400 hover:text-[#D4AF37] px-1 mt-1 block">
                                                    + Lihat Selengkapnya
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-full lg:w-80 shrink-0">
                        <div className="bg-[#D4AF37] text-white p-6 rounded-t-2xl">
                            <h3 className="text-xl font-serif font-bold mb-1">Kegiatan Mendatang</h3>
                            <p className="text-white/80 text-sm">Jangan lewatkan persekutuan kita.</p>
                        </div>
                        <div className="bg-gray-900 text-white p-6 rounded-b-2xl shadow-xl">
                            {upcomingEvents.length > 0 ? (
                                <div className="space-y-6">
                                    {upcomingEvents.map((evt, i) => (
                                        <button key={i} onClick={() => setSelectedEvent(evt)} className="group block text-left w-full border-b border-gray-800 last:border-0 pb-4 last:pb-0">
                                            <div className="flex items-start space-x-3">
                                                <div className="shrink-0 w-12 text-center bg-white/10 rounded-md p-1 group-hover:bg-[#D4AF37] transition-colors">
                                                    <span className="block text-xs uppercase opacity-70">{format(parseEventDate(evt.date), "MMM", { locale: id })}</span>
                                                    <span className="block text-lg font-bold leading-none">{format(parseEventDate(evt.date), "dd")}</span>
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-sm group-hover:text-[#D4AF37] transition-colors line-clamp-2">{evt.title}</h4>
                                                    {evt.liturgicalName && (
                                                        <span className="text-[10px] uppercase font-bold text-[#D4AF37] block mt-0.5">{evt.liturgicalName}</span>
                                                    )}
                                                    <span className="text-xs text-gray-400 mt-1 block">{format(parseEventDate(evt.date), "EEEE, HH:mm", { locale: id })} WIB</span>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-400 text-sm">Belum ada kegiatan mendatang.</p>
                            )}
                            <div className="mt-8 pt-6 border-t border-gray-800 text-center">
                                <Link href="/ibadah" className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white transition-colors">
                                    Lihat Semua Jadwal &rarr;
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Event Details Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
                    <div className="bg-white text-gray-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl relative" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelectedEvent(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 z-10 p-2 bg-white/80 rounded-full">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <div className="p-8 md:p-12">
                            {/* Header */}
                            <div className="text-center mb-10 border-b border-gray-100 pb-8">
                                <span className="inline-block bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                                    {selectedEvent.category}
                                </span>
                                {selectedEvent.liturgicalName && (
                                    <h3 className="text-lg font-serif text-[#D4AF37] font-bold mb-1 uppercase tracking-widest">{selectedEvent.liturgicalName}</h3>
                                )}
                                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">{selectedEvent.title}</h2>
                                <p className="text-gray-500 text-lg flex items-center justify-center gap-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    {format(parseEventDate(selectedEvent.date), "EEEE, d MMMM yyyy - HH:mm", { locale: id })} WIB
                                </p>
                                {selectedEvent.location && (
                                    <p className="text-gray-500 text-lg flex items-center justify-center gap-2 mt-1">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        {selectedEvent.location}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col md:flex-row gap-12">
                                {/* Left Column: Roster */}
                                <div className="flex-1">
                                    <h3 className="font-serif font-bold text-xl mb-6 border-b border-gray-200 pb-3 flex items-center">
                                        <span className="w-2 h-8 bg-[#D4AF37] mr-3 rounded-sm"></span>
                                        Presbiter & Petugas
                                    </h3>

                                    {selectedEvent.roster?.seragam && (
                                        <div className="mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                                            <span className="text-xs uppercase tracking-widest text-gray-500 block mb-1 font-bold">Seragam</span>
                                            <span className="font-bold text-gray-900">{selectedEvent.roster.seragam}</span>
                                        </div>
                                    )}

                                    <div className="space-y-6">
                                        {/* PF */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0 relative">
                                                {selectedEvent.roster?.preacherRef?.foto ? (
                                                    <Image src={urlFor(selectedEvent.roster.preacherRef.foto).url()} alt="PF" fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xs">PF</div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Pelayan Firman</p>
                                                <p className="font-bold text-gray-900">
                                                    {selectedEvent.roster?.isGuestPreacher ? selectedEvent.roster.guestPreacherName : selectedEvent.roster?.preacherRef?.namaLengkap || "-"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Liturgos */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0 relative">
                                                {selectedEvent.roster?.liturgos?.foto ? (
                                                    <Image src={urlFor(selectedEvent.roster.liturgos.foto).url()} alt="Lit" fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xs">PL</div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Liturgos</p>
                                                <p className="font-medium text-gray-900">{selectedEvent.roster?.liturgos?.namaLengkap || "-"}</p>
                                            </div>
                                        </div>

                                        {/* Others */}
                                        {selectedEvent.roster?.others?.map((item, idx) => (
                                            <div key={idx} className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0 relative">
                                                    {item.person?.foto ? (
                                                        <Image src={urlFor(item.person.foto).url()} alt="Role" fill className="object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xs">{item.role.substring(0, 2)}</div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">{item.role}</p>
                                                    <p className="font-medium text-gray-900">{item.person?.namaLengkap || "-"}</p>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Pianis */}
                                        <div className="flex items-center space-x-4 border-t border-gray-100 pt-4">
                                            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0 relative">
                                                {selectedEvent.roster?.pianis?.foto ? (
                                                    <Image src={urlFor(selectedEvent.roster.pianis.foto).url()} alt="Pianis" fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xs">MUS</div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Pianis / Organist</p>
                                                <p className="font-medium text-gray-900">{selectedEvent.roster?.pianis?.namaLengkap || "-"}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Middle Column: Documents */}
                                {(selectedEvent.tataIbadahFile || selectedEvent.wartaJemaatFile) && (
                                    <div className="w-full md:w-64 shrink-0 flex flex-col gap-4 self-start">
                                        <h3 className="font-serif font-bold text-xl mb-2 border-b border-gray-200 pb-3 flex items-center md:hidden">
                                            <span className="w-2 h-8 bg-[#D4AF37] mr-3 rounded-sm"></span>
                                            Dokumen
                                        </h3>

                                        {selectedEvent.tataIbadahFile && (
                                            <a
                                                href={`${selectedEvent.tataIbadahFile}?dl=`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-xl hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37] transition-all group group-hover:shadow-lg text-center h-32"
                                            >
                                                <svg className="w-8 h-8 mb-2 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                                <span className="font-bold text-sm uppercase tracking-wide">Unduh Tata Ibadah</span>
                                                <span className="text-[10px] opacity-60 mt-1 uppercase font-bold tracking-widest">PDF Document</span>
                                            </a>
                                        )}

                                        {selectedEvent.wartaJemaatFile && (
                                            <a
                                                href={`${selectedEvent.wartaJemaatFile}?dl=`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-xl hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37] transition-all group group-hover:shadow-lg text-center h-32"
                                            >
                                                <svg className="w-8 h-8 mb-2 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                                                <span className="font-bold text-sm uppercase tracking-wide">Unduh Warta Jemaat</span>
                                                <span className="text-[10px] opacity-60 mt-1 uppercase font-bold tracking-widest">PDF Document</span>
                                            </a>
                                        )}
                                    </div>
                                )}

                                {/* Right Column: Liturgy */}
                                <div className="flex-1 bg-gray-50 p-6 rounded-xl border border-gray-100">
                                    <h3 className="font-serif font-bold text-xl mb-6 border-b border-gray-200 pb-3 flex items-center">
                                        <span className="w-2 h-8 bg-gray-800 mr-3 rounded-sm"></span>
                                        Pembacaan & Lagu
                                    </h3>

                                    {(selectedEvent.tataIbadah || selectedEvent.urutanIbadah) ? (
                                        <div className="space-y-4">
                                            {(selectedEvent.tataIbadah || selectedEvent.urutanIbadah?.map(item => ({ title: item.uraian, content: item.referensi })))?.map((item, idx) => (
                                                <div key={idx} className="flex gap-4">
                                                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-600 shrink-0 mt-0.5">
                                                        {idx + 1}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">{item.title}</p>
                                                        <p className="font-serif font-medium text-lg text-gray-900">{item.content}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-400 italic text-center py-8">Belum ada data tata ibadah.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
