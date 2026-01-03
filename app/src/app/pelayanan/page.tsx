
import { client } from "@/sanity/client";
import { PELAYANAN_QUERY } from "@/sanity/queries";

export default async function PelayananPage() {
    const pelayanan = await client.fetch(PELAYANAN_QUERY);

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-12">Pelayanan & Kategorial</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
                {pelayanan.map((item: any, index: number) => (
                    <div key={index} className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden">
                        <div className="bg-blue-600 p-4">
                            <h2 className="text-xl font-bold text-white">{item.namaPelayanan}</h2>
                            <span className="inline-block mt-1 bg-white/20 text-white text-xs px-2 py-1 rounded">
                                Kategori: {item.kategori}
                            </span>
                        </div>

                        <div className="p-6">
                            <div className="mb-4">
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Deskripsi</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.deskripsi}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Jadwal Rutin</h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm">{item.jadwal}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Penanggung Jawab</h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                                        {item.penanggungJawab?.namaLengkap || 'Belum Ditentukan'}
                                    </p>
                                </div>
                            </div>

                            {item.kontakWhatsApp && (
                                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                                    <a
                                        href={`https://wa.me/${item.kontakWhatsApp}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-green-600 font-medium hover:text-green-700"
                                    >
                                        Hubungi via WhatsApp
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
