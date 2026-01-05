import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'calendarEvent',
    title: 'Kalender Kegiatan',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Nama Kegiatan',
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
                    'Rapat (PHMJ/Majelis)',
                    'Pelatihan / Seminar',
                    'Hari Raya Nasional (HUT RI/Hari Ibu)',
                    'HUT Gereja / Pelkat',
                    'Kegiatan Lainnya'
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
