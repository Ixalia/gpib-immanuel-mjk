import { defineType, defineField } from 'sanity'
import { wartaIbadahRow } from './wartaIbadahRow'

export default defineType({
    name: 'wartaIbadah',
    title: 'Warta Ibadah',
    type: 'document',
    fields: [
        defineField({
            name: 'minggu',
            title: 'Hari Minggu',
            type: 'string',
            validation: r => r.required()
        }),
        defineField({
            name: 'tanggal',
            title: 'Tanggal',
            type: 'date',
            validation: r => r.required()
        }),
        defineField({
            name: 'tema',
            title: 'Tema Ibadah',
            type: 'string'
        }),
        defineField({
            name: 'tahunGerejawi',
            title: 'Tahun Gerejawi',
            type: 'string',
            options: {
                list: ['Adven', 'Natal', 'Epifani', 'Pra-Paskah', 'Paskah', 'Pentakosta', 'Akhir Tahun Gerejawi']
            }
        }),
        defineField({
            name: 'waktu',
            title: 'Waktu Ibadah (Jam)',
            type: 'string',
            description: 'Format: HH:mm (Contoh: 09:00)',
            validation: r => r.required().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { name: 'time', invert: false })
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

        defineField({
            name: 'urutanIbadah',
            title: 'Urutan Tata Ibadah',
            type: 'array',
            of: [{ type: 'wartaIbadahRow' }],
            validation: r => r.required().min(1)
        }),
        defineField({
            name: 'filePDF',
            title: 'File PDF Resmi',
            type: 'file',
            options: { accept: 'application/pdf' }
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: ['Draft', 'Disetujui PHMJ', 'Final']
            },
            initialValue: 'Draft'
        })
    ],
    preview: {
        select: {
            title: 'minggu',
            subtitle: 'tanggal'
        }
    }
})