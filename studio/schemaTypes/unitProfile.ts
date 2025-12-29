import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'unitProfile',
    title: 'Profil Unit (Pelkat/Komisi)',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Nama Unit',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Slug (URL)',
            type: 'slug',
            options: { source: 'name', maxLength: 96 }
        }),
        defineField({
            name: 'category',
            title: 'Kategori',
            type: 'string',
            options: {
                list: ['Pelkat', 'Komisi']
            }
        }),

        // HERO
        defineField({
            name: 'heroImage',
            title: 'Gambar Utama (Hero)',
            type: 'image',
            options: { hotspot: true }
        }),
        defineField({
            name: 'heroVideo',
            title: 'Video Background (Opsional)',
            type: 'file',
            options: { accept: 'video/*' }
        }),
        defineField({
            name: 'heroTitle',
            title: 'Judul di Banner Utama',
            type: 'string',
            description: 'Contoh: Pelayanan Anak GPIB Paulus'
        }),

        // INTRO & QUOTE
        defineField({
            name: 'introTitle',
            title: 'Judul Intro',
            type: 'string',
            description: 'Contoh: Pelayanan Untuk Generasi Penerus'
        }),
        defineField({
            name: 'introQuote',
            title: 'Kutipan/Quote',
            type: 'text',
            rows: 3
        }),

        // INFO CARDS
        defineField({
            name: 'infoCards',
            title: 'Kartu Info (3 Kolom)',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({ name: 'iconName', title: 'Nama Icon (Singkat)', type: 'string' }),
                    defineField({ name: 'title', title: 'Judul', type: 'string' }),
                    defineField({ name: 'description', title: 'Deskripsi', type: 'text' })
                ]
            }],
            validation: Rule => Rule.max(3)
        }),

        // ABOUT SECTION
        defineField({
            name: 'aboutTitle',
            title: 'Judul Seksi "Tentang"',
            type: 'string'
        }),
        defineField({
            name: 'aboutText',
            title: 'Teks "Tentang"',
            type: 'text'
        }),

        // LEADERS / PENGURUS
        defineField({
            name: 'leaderTitle',
            title: 'Judul Seksi Pengurus',
            type: 'string',
            initialValue: 'Susunan Pengurus 2022-2027'
        }),
        defineField({
            name: 'leaders',
            title: 'Daftar Pengurus',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({ name: 'role', title: 'Jabatan', type: 'string' }),
                    defineField({ name: 'name', title: 'Nama', type: 'string' })
                ],
                preview: {
                    select: { title: 'role', subtitle: 'name' }
                }
            }]
        }),

        // GALLERIES
        defineField({
            name: 'galleryImages',
            title: 'Galeri Foto Kegiatan',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }]
        }),

        // CTA GREEN BLOCK
        defineField({
            name: 'ctaTitle',
            title: 'Judul CTA Hijau',
            type: 'string',
            initialValue: 'Mari Menjadi Kakak Layan'
        }),
        defineField({
            name: 'ctaButtonText',
            title: 'Teks Tombol CTA',
            type: 'string',
            initialValue: 'Hubungi Kami'
        })
    ]
})
