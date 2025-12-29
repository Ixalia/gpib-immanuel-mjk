import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'churchLeader',
    title: 'Pelayan Gereja',
    type: 'document',
    fields: [
        defineField({
            name: 'namaLengkap',
            title: 'Nama Lengkap',
            type: 'string',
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
            name: 'biografiSingkat',
            title: 'Biografi Singkat',
            type: 'text'
        }),
        defineField({
            name: 'foto',
            title: 'Foto',
            type: 'image'
        }),
        defineField({
            name: 'urutanTampil',
            title: 'Urutan Tampil',
            type: 'number'
        })
    ]
})