import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'khotbah',
    title: 'Khotbah Mingguan',
    type: 'document',
    fields: [
        defineField({
            name: 'judulKhotbah',
            title: 'Judul Khotbah',
            type: 'string'
        }),
        defineField({
            name: 'tanggal',
            title: 'Tanggal',
            type: 'date',
            validation: Rule => Rule.custom(date => {
                if (!date) {
                    return true
                }
                const wibOffset = 7 * 60 * 60 * 1000 // +7 jam
                const wibDate = new Date(new Date(date).getTime() + wibOffset)
                const day = wibDate.getUTCDay()
                return day === 0 || 'Tanggal khotbah harus hari Minggu'
            })
        }),
        defineField({
            name: 'pendeta',
            title: 'Pendeta',
            type: 'reference',
            to: [{ type: 'churchLeader' }]
        }),
        defineField({
            name: 'bacaanAlkitab',
            title: 'Bacaan Alkitab',
            type: 'string'
        }),
        defineField({
            name: 'ringkasan',
            title: 'Ringkasan',
            type: 'text'
        }),
        defineField({
            name: 'videoYouTube',
            title: 'Video YouTube',
            type: 'url'
        })
    ]
})