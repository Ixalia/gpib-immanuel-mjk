import Link from "next/link";
import { format } from "date-fns";

export interface EventItem {
    _id: string;
    minggu: string;
    tanggal: string; // ISO date string
    tema: string;
    // ... possibly other fields
}

interface EventSectionProps {
    events: EventItem[];
}

export default function EventSection({ events }: EventSectionProps) {
    // If no events, showing dummy data or empty state
    const displayEvents = events?.length > 0 ? events : [];

    return (
        <section className="py-20 bg-[#fafafa]">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-serif text-center uppercase tracking-widest text-gray-800 mb-16">
                    Next Events
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative">
                    {/* Vertical Divider (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>

                    {displayEvents.map((event, index) => {
                        const dateObj = new Date(event.tanggal);
                        const day = format(dateObj, 'dd');
                        const month = format(dateObj, 'MMM');

                        return (
                            <div key={event._id} className={`flex flex-col items-center text-center ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                <div className="mb-6">
                                    <span className="text-4xl font-serif text-gray-800 mr-2">{day}</span>
                                    <span className="text-2xl font-serif text-gray-500 uppercase">/ {month}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.tema || event.minggu}</h3>
                                <p className="text-gray-500 italic mb-4">{format(dateObj, 'EEEE, d MMMM yyyy')}</p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-sm">
                                    Mari bergabung dalam ibadah {event.minggu} bersama kami.
                                </p>
                                <Link href={`/warta/${event._id}`} className="text-xs uppercase tracking-widest text-gray-500 hover:text-black border-b border-gray-300 hover:border-black pb-1 transition-colors">
                                    More Info &gt;&gt;
                                </Link>
                            </div>
                        )
                    })}

                    {displayEvents.length === 0 && (
                        <div className="col-span-2 text-center text-gray-500 italic">
                            Belum ada jadwal ibadah mendatang.
                        </div>
                    )}
                </div>

                {/* Quote */}
                <div className="mt-20 text-center max-w-2xl mx-auto">
                    <p className="text-gray-500 italic leading-relaxed text-sm">
                        &quot;Sebab Aku ini mengetahui rancangan-rancangan apa yang ada pada-Ku mengenai kamu, demikianlah firman TUHAN, yaitu rancangan damai sejahtera dan bukan rancangan kecelakaan, untuk memberikan kepadamu hari depan yang penuh harapan.&quot;
                    </p>
                    <p className="text-gray-800 font-bold mt-4 text-xs uppercase tracking-widest">Yeremia 29:11</p>
                </div>
            </div>
        </section>
    );
}
