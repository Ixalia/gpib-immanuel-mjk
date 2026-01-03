import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'calendarEvent',
    title: 'Kalender Kegiatan & Ibadah',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Nama Kegiatan / Ibadah',
            type: 'string',
            validation: Rule => Rule.required()
        }),
        defineField({
            name: 'slug',
            title: 'Slug (URL)',
            type: 'slug',
            options: { source: 'title', maxLength: 96 },
            validation: Rule => Rule.required()
        }),
        defineField({
            name: 'date',
            title: 'Waktu Pelaksanaan',
            type: 'datetime',
            validation: Rule => Rule.required()
        }),
        defineField({
            name: 'category',
            title: 'Kategori',
            type: 'string',
            options: {
                list: [
                    'Ibadah Minggu',
                    'Ibadah Keluarga (Sektor)',
                    'Ibadah Pelkat (PA/PT/GP/PKP/PKB/PKLU)',
                    'Hari Raya Gerejawi (Natal/Paskah/dll)',
                    'Hari Raya Nasional (HUT RI/Hari Ibu)',
                    'Kegiatan Lainnya'
                ]
            }
        }),
        defineField({
            name: 'liturgicalName',
            title: 'Nama Minggu / Tahun Gerejawi (Khusus Ibadah Minggu)',
            description: 'Contoh: Minggu Adven I, Minggu Epifani III',
            type: 'string',
            options: {
                list: [
                    'Minggu Adven I', 'Minggu Adven II', 'Minggu Adven III', 'Minggu Adven IV',
                    'Malam Natal', 'Hari Natal (25 Des)', 'Natal II (26 Des)', 'Akhir Tahun', 'Tahun Baru',
                    'Minggu Epifani I', 'Minggu Epifani II', 'Minggu Epifani III', 'Minggu Epifani IV',
                    'Minggu Epifani V', 'Minggu Epifani VI', 'Minggu Epifani VII', 'Minggu Epifani VIII', 'Minggu Transfigurasi',
                    'Rabu Abu', 'Minggu Pra-Paskah I', 'Minggu Pra-Paskah II', 'Minggu Pra-Paskah III',
                    'Minggu Pra-Paskah IV', 'Minggu Pra-Paskah V', 'Minggu Palmarum',
                    'Kamis Putih', 'Jumat Agung', 'Sabtu Sunyi', 'Hari Paskah', 'Paskah II',
                    'Minggu Paskah II', 'Minggu Paskah III', 'Minggu Paskah IV', 'Minggu Paskah V', 'Minggu Paskah VI', 'Minggu Paskah VII',
                    'Kenaikan Tuhan Yesus', 'Minggu Exaudi', 'Hari Pentakosta', 'Minggu Trinitas',
                    'Minggu Sesudah Pentakosta I', 'Minggu Sesudah Pentakosta II', 'Minggu Sesudah Pentakosta III', 'Minggu Sesudah Pentakosta IV',
                    'Minggu Sesudah Pentakosta V', 'Minggu Sesudah Pentakosta VI', 'Minggu Sesudah Pentakosta VII', 'Minggu Sesudah Pentakosta VIII',
                    'Minggu Sesudah Pentakosta IX', 'Minggu Sesudah Pentakosta X', 'Minggu Sesudah Pentakosta XI', 'Minggu Sesudah Pentakosta XII',
                    'Minggu Sesudah Pentakosta XIII', 'Minggu Sesudah Pentakosta XIV', 'Minggu Sesudah Pentakosta XV', 'Minggu Sesudah Pentakosta XVI',
                    'Minggu Sesudah Pentakosta XVII', 'Minggu Sesudah Pentakosta XVIII', 'Minggu Sesudah Pentakosta XIX', 'Minggu Sesudah Pentakosta XX',
                    'Minggu Sesudah Pentakosta XXI', 'Minggu Sesudah Pentakosta XXII', 'Minggu Sesudah Pentakosta XXIII', 'Minggu Sesudah Pentakosta XXIV',
                    'Minggu Sesudah Pentakosta XXV', 'Minggu Sesudah Pentakosta XXVI', 'Minggu Sesudah Pentakosta XXVII',
                    'Minggu Akhir Tahun Gerejawi'
                ]
            }
        }),
        defineField({
            name: 'location',
            title: 'Lokasi (Tempat)',
            type: 'string',
            initialValue: 'Gedung Gereja GPIB Immanuel Mojokerto'
        }),
        defineField({
            name: 'description',
            title: 'Deskripsi Singkat',
            type: 'text'
        }),

        // --- PELAYAN BERTUGAS (ROSTER) ---
        defineField({
            name: 'roster',
            title: 'Pelayan Bertugas',
            type: 'object',
            fields: [
                defineField({
                    name: 'isGuestPreacher',
                    title: 'Pengkhotbah Tamu? (Ceklis jika bukan dari data jemaat)',
                    type: 'boolean',
                    initialValue: false
                }),
                defineField({
                    name: 'preacherRef',
                    title: 'Pelayan Firman (Dari Database)',
                    type: 'reference',
                    to: [{ type: 'jemaat' }, { type: 'churchLeader' }],
                    hidden: ({ parent }) => parent?.isGuestPreacher
                }),
                defineField({
                    name: 'guestPreacherName',
                    title: 'Nama Pengkhotbah Tamu',
                    type: 'string',
                    hidden: ({ parent }) => !parent?.isGuestPreacher
                }),
                defineField({
                    name: 'liturgos',
                    title: 'Liturgos (Pemimpin Pujian)',
                    type: 'reference',
                    to: [{ type: 'jemaat' }]
                }),
                defineField({
                    name: 'pianis',
                    title: 'Pianis / Organis',
                    type: 'reference',
                    to: [{ type: 'jemaat' }]
                }),
                defineField({
                    name: 'seragam',
                    title: 'Seragam Majelis Jemaat',
                    description: 'Contoh: Hitam Putih / Batik / Baniang',
                    type: 'string'
                }),
                defineField({
                    name: 'others',
                    title: 'Petugas Lainnya (Kolektan, Penyambut, dll)',
                    type: 'array',
                    of: [{
                        type: 'object',
                        fields: [
                            defineField({ name: 'role', title: 'Tugas', type: 'string' }),
                            defineField({ name: 'person', title: 'Nama Anggota', type: 'reference', to: [{ type: 'jemaat' }] })
                        ]
                    }]
                })
            ]
        }),


        // --- DOKUMEN ---
        defineField({
            name: 'tataIbadahFile',
            title: 'File Tata Ibadah (PDF)',
            description: 'Unggah file PDF Tata Ibadah yang dapat diunduh jemaat.',
            type: 'file',
            options: { accept: '.pdf' }
        }),
        defineField({
            name: 'wartaJemaatFile',
            title: 'File Warta Jemaat (PDF)',
            description: 'Unggah file PDF Warta Jemaat yang dapat diunduh jemaat.',
            type: 'file',
            options: { accept: '.pdf' }
        }),

        // --- TATA IBADAH (SONGS) ---
        defineField({
            name: 'tataIbadah',
            title: 'Pembacaan & Lagu-Lagu (Tata Ibadah)',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        defineField({ name: 'title', title: 'Judul / Bagian', type: 'string', initialValue: '' }),
                        defineField({ name: 'content', title: 'Isi / Lagu', type: 'string' })
                    ],
                    preview: {
                        select: {
                            title: 'title',
                            subtitle: 'content'
                        }
                    }
                }
            ]
        })
    ],
    preview: {
        select: {
            title: 'title',
            date: 'date',
            subtitle: 'category'
        },
        prepare({ title, date, subtitle }) {
            return {
                title: title,
                subtitle: `${new Date(date).toLocaleDateString()} - ${subtitle}`
            }
        }
    }
})
