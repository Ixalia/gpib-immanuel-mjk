
import { client } from "@/sanity/client";
import { CHURCH_LEADERS_QUERY } from "@/sanity/queries";
import Image from "next/image";

export default async function AboutPage() {
    const leaders = await client.fetch(CHURCH_LEADERS_QUERY);

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-12">Tentang Kami</h1>

            <section className="w-full max-w-5xl">
                <h2 className="text-2xl font-semibold mb-8 border-b pb-2">Pelayan Gereja (PHMJ & Majelis)</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {leaders.map((leader: any, index: number) => (
                        <div key={index} className="bg-white dark:bg-neutral-800 rounded-lg shadow-md overflow-hidden">
                            {leader.fotoUrl ? (
                                <div className="relative h-64 w-full">
                                    <Image
                                        src={leader.fotoUrl}
                                        alt={leader.namaLengkap}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="h-64 w-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-400">No Photo</span>
                                </div>
                            )}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">{leader.jabatan}</p>
                                <p className="text-sm text-gray-500 mb-4">{leader.periodePelayanan}</p>
                                {leader.biografiSingkat && (
                                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
                                        {leader.biografiSingkat}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
