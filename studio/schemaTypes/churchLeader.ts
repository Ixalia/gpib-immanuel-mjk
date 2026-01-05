import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'churchLeader',
    title: 'Pelayan Gereja',
    type: 'document',
    fields: [
        defineField({
            name: 'person',
            title: 'Personil (Dari Data Jemaat)',
            type: 'reference',
            to: [{ type: 'jemaat' }],
            validation: R => R.required()
        }),
        defineField({
            name: 'jabatan',
            title: 'Jabatan',
            type: 'string',
            options: {
                list: [
                    'Pendeta Jemaat',
                    'Ketua PHMJ',
                    'Sekretaris',
                    'Bendahara',
                    'Majelis'
                ]
            }
        }),
        defineField({
            name: 'periodePelayanan',
            title: 'Periode Pelayanan',
            type: 'string'
        }),
        defineField({
            name: 'urutanTampil',
            title: 'Urutan Tampil',
            type: 'number'
        })
    ],
    preview: {
        select: {
            title: 'person.namaLengkap',
            subtitle: 'jabatan',
            media: 'person.foto'
        }
    }
})