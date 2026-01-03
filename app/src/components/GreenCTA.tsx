export default function GreenCTA({ title, buttonText }: { title: string, buttonText: string }) {
    return (
        <section className="bg-[#37F248] py-24 px-6 text-left relative overflow-hidden">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
                <div className="max-w-2xl z-10">
                    <h2 className="text-3xl md:text-5xl font-serif text-black leading-tight mb-4">
                        {title}
                    </h2>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/60">HUBUNGI KAMI UNTUK BERGABUNG</p>
                </div>

                <div className="mt-8 md:mt-0 z-10">
                    <button className="border border-black text-black px-8 py-3 uppercase text-sm tracking-widest hover:bg-black hover:text-white transition-colors">
                        {buttonText}
                    </button>
                </div>
            </div>
            {/* Artistic element or pattern could be added here */}
        </section>
    )
}
