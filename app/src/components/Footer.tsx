interface FooterProps {
    data?: any;
}

export default function Footer({ data }: FooterProps) {
    return (
        <footer className="bg-[#2a2a2a] text-white py-16">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* About Us */}
                <div>
                    <h3 className="text-lg font-serif mb-6 tracking-widest uppercase">About Us</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Lonceng Gereja Immanuel berdentang, memanggil umat Tuhan untuk datang beribadah.
                        Sebuah komunitas yang inklusif untuk semua yang percaya pada kasih dan semangat Gereja.
                    </p>
                    <div className="flex space-x-4">
                        {/* Social Icons Placeholder */}
                        <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
                        <div className="w-5 h-5 bg-gray-600 rounded-full"></div>
                    </div>
                </div>

                {/* Address */}
                <div>
                    <h3 className="text-lg font-serif mb-6 tracking-widest uppercase">Address</h3>
                    <div className="text-gray-400 text-sm leading-relaxed space-y-2">
                        <p>Jl. Merdeka Timur No. 10</p>
                        <p>Gambir, Jakarta Pusat</p>
                        <br />
                        <p>info@gpibimmanuel.org</p>
                    </div>
                </div>

                {/* Subscribe */}
                <div>
                    <h3 className="text-lg font-serif mb-6 tracking-widest uppercase">Subscribe for Emails</h3>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-xs uppercase text-gray-400 mb-1">Email *</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full bg-transparent border border-gray-600 p-2 text-white focus:outline-none focus:border-white transition-colors"
                            />
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="newsletter" className="rounded border-gray-600 bg-transparent" />
                            <label htmlFor="newsletter" className="text-xs text-gray-400">Yes, subscribe me to your newsletter.</label>
                        </div>
                        <button type="submit" className="w-full bg-gray-400 hover:bg-white hover:text-black text-white py-2 transition-colors uppercase text-sm tracking-widest">
                            Subscribe Now
                        </button>
                    </form>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-xs text-gray-500 flex justify-between">
                <p>&copy; 2026 GPIB Immanuel. Pengembangan dan Pemeliharaan oleh Komisi Multimedia.</p>
                <div className="space-x-4">
                    <span>Terms & Conditions</span>
                    <span>Privacy Policy</span>
                </div>
            </div>
        </footer>
    );
}
