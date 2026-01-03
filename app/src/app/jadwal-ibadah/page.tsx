
import { client } from "@/sanity/client";
import { JADWAL_IBADAH_QUERY } from "@/sanity/queries";

export default async function JadwalIbadahPage() {
    const jadwal = await client.fetch(JADWAL_IBADAH_QUERY);

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-12">Jadwal Ibadah</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {jadwal.map((item: any, index: number) => (
                    <div key={index} className="bg-white dark:bg-neutral-800 p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-xl font-bold">{item.namaIbadah}</h2>
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                {item.kategori}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <p className="flex items-center">
                                <span className="font-semibold w-24">Hari:</span>
                                {item.hari}
                            </p>
                            <p className="flex items-center">
                                <span className="font-semibold w-24">Jam:</span>
                                {item.jamMulai} WIB
                            </p>
                            <p className="flex items-center">
                                <span className="font-semibold w-24">Bahasa:</span>
                                {item.bahasa}
                            </p>
                            <p className="flex items-center">
                                <span className="font-semibold w-24">Lokasi:</span>
                                {item.lokasi}
                            </p>
                        </div>

                        {item.onlineLink && (
                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                <a
                                    href={item.onlineLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium flex items-center gap-2"
                                >
                                    Link Live Streaming
                                </a>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </main>
    );
}
