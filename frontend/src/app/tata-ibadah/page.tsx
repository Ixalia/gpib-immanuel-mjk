
import { client } from "@/sanity/client";
import { TATA_IBADAH_QUERY } from "@/sanity/queries";

export default async function TataIbadahPage() {
    const tataIbadah = await client.fetch(TATA_IBADAH_QUERY);

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-12">Tata Ibadah & Liturgi</h1>

            <div className="w-full max-w-4xl space-y-6">
                {tataIbadah.map((item: any, index: number) => (
                    <div key={index} className="bg-white dark:bg-neutral-800 p-6 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h2 className="text-xl font-bold">{item.judul}</h2>
                                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-purple-900 dark:text-purple-300">
                                    {item.masaGerejawi}
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-1">{item.deskripsi}</p>
                            <p className="text-xs text-gray-400">Berlaku: {new Date(item.tanggalBerlaku).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>

                        {item.filePdfUrl && (
                            <a
                                href={item.filePdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-colors shrink-0"
                            >
                                Download PDF
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </main>
    );
}
