
import { client } from "@/sanity/client";
import { KHOTBAH_QUERY } from "@/sanity/queries";

export default async function KhotbahPage() {
    const khotbah = await client.fetch(KHOTBAH_QUERY);

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-12">Arsip Khotbah</h1>

            <div className="w-full max-w-4xl space-y-8">
                {khotbah.map((item: any, index: number) => (
                    <article key={index} className="bg-white dark:bg-neutral-800 rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
                        <div className="md:w-1/3 min-h-[200px] bg-gray-100 relative">
                            {item.videoYouTube ? (
                                <iframe
                                    className="absolute inset-0 w-full h-full"
                                    src={`https://www.youtube.com/embed/${getYouTubeID(item.videoYouTube)}`}
                                    title={item.judulKhotbah}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">
                                    No Video
                                </div>
                            )}
                        </div>

                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="text-xl font-bold line-clamp-2">{item.judulKhotbah}</h2>
                                    <span className="text-sm text-gray-500 shrink-0 ml-2">
                                        {new Date(item.tanggal).toLocaleDateString('id-ID')}
                                    </span>
                                </div>

                                <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-4">
                                    {item.pendeta?.namaLengkap}
                                </p>

                                <div className="mb-4">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Bacaan Alkitab</h3>
                                    <p className="text-sm font-medium">{item.bacaanAlkitab}</p>
                                </div>

                                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                                    {item.ringkasan}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}

function getYouTubeID(url: string) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}
