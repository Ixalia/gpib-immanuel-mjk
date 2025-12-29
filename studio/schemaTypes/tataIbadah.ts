import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'tataIbadah',
    title: 'Tata Ibadah & Liturgi',
    type: 'document',
    fields: [
        defineField({
            name: 'judul',
            title: 'Judul',
            type: 'string',
            validation: R => R.required()
        }),
        defineField({
            name: 'masaGerejawi',
            title: 'Masa Gerejawi',
            type: 'string',
            options: {
                list: [
                    'Adven',
                    'Natal',
                    'Pra-Paskah',
                    'Paskah',
                    'Pentakosta',
                    'Biasa'
                ]
            }
        }),
        defineField({
            name: 'deskripsi',
            title: 'Deskripsi',
            type: 'text',
            readOnly: true
        }),
        defineField({
            name: 'filePDF',
            title: 'File Liturgi (PDF)',
            type: 'file',
            validation: R => R.required()
        }),
        defineField({
            name: 'tanggalBerlaku',
            title: 'Tanggal Berlaku',
            type: 'date'
        })
    ]
})