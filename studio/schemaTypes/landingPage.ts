import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'landingPage',
    title: 'Halaman Beranda',
    type: 'document',
    fields: [
        // Hero Section
        defineField({
            name: 'heroSection',
            title: 'Hero / Banner Utama',
            type: 'object',
            fields: [
                defineField({ name: 'title', title: 'Judul Besar', type: 'string' }),
                defineField({ name: 'subtitle', title: 'Sub Judul', type: 'string' }),
                defineField({ name: 'backgroundImage', title: 'Gambar Background', type: 'image', options: { hotspot: true } }),
                defineField({ name: 'heroVideo', title: 'Video Background (Opsional)', type: 'file', options: { accept: 'video/*' } }),
                defineField({ name: 'ctaText', title: 'Teks Tombol', type: 'string' }),
                defineField({ name: 'ctaLink', title: 'Link Tombol', type: 'string' }),
            ]
        }),

        // Welcome Section
        defineField({
            name: 'welcomeSection',
            title: 'Bagian Sambutan (Welcoming You Home)',
            type: 'object',
            fields: [
                defineField({ name: 'title', title: 'Judul', type: 'string' }),
                defineField({ name: 'description', title: 'Deskripsi', type: 'text' }),
            ]
        }),

        // Featured Cards
        defineField({
            name: 'featuredCards',
            title: 'Kartu Unggulan',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    defineField({ name: 'title', title: 'Judul Kartu', type: 'string' }),
                    defineField({ name: 'description', title: 'Deskripsi Singkat', type: 'text' }),
                    defineField({ name: 'image', title: 'Gambar', type: 'image', options: { hotspot: true } }),
                    defineField({ name: 'link', title: 'Link Tujuan', type: 'string' }),
                ]
            }],
            validation: Rule => Rule.max(3)
        }),

        // Footer CTA
        defineField({
            name: 'footerCta',
            title: 'Footer Call to Action',
            type: 'object',
            fields: [
                defineField({ name: 'title', title: 'Judul', type: 'string' }),
                defineField({ name: 'subtitle', title: 'Sub Judul', type: 'string' }),
                defineField({ name: 'primaryButtonText', title: 'Teks Tombol Utama', type: 'string' }),
                defineField({ name: 'secondaryButtonText', title: 'Teks Tombol Kedua', type: 'string' }),
            ]
        })
    ]
})
