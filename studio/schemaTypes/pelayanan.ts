import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'pelayanan',
    title: 'Pelayanan & Kategorial',
    type: 'document',
    fields: [
        defineField({
            name: 'namaPelayanan',
            title: 'Nama Pelayanan',
            type: 'string'
        }),
        defineField({
            name: 'kategori',
            title: 'Kategori',
            type: 'string',
            options: {
                list: [
                    'Anak',
                    'Remaja',
                    'Pemuda',
                    'Perempuan',
                    'Pria',
                    'Lansia',
                    'Musik',
                    'Diakonia'
                ]
            }
        }),
        defineField({
            name: 'deskripsi',
            title: 'Deskripsi',
            type: 'text'
        }),
        defineField({
            name: 'jadwal',
            title: 'Jadwal',
            type: 'string'
        }),
        defineField({
            name: 'penanggungJawab',
            title: 'Penanggung Jawab',
            type: 'reference',
            to: [{ type: 'churchLeader' }]
        }),
        defineField({
            name: 'kontakWhatsApp',
            title: 'Kontak WhatsApp',
            type: 'string'
        })
    ]
})