import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'churchProfile',
    title: 'Profil Gereja',
    type: 'document',
    fields: [
        defineField({
            name: 'namaGereja',
            title: 'Nama Gereja',
            type: 'string',
            validation: R => R.required()
        }),
        defineField({
            name: 'namaResmiSinode',
            title: 'Nama Resmi Sinode',
            type: 'string',
            initialValue: 'Gereja Protestan di Indonesia bagian Barat'
        }),
        defineField({
            name: 'alamatLengkap',
            title: 'Alamat Lengkap',
            type: 'text'
        }),
        defineField({
            name: 'wilayahPelayanan',
            title: 'Wilayah Pelayanan',
            type: 'string'
        }),
        defineField({
            name: 'tahunBerdiri',
            title: 'Tahun Berdiri',
            type: 'number'
        }),
        defineField({
            name: 'deskripsiSingkat',
            title: 'Deskripsi Singkat',
            type: 'text'
        }),
        defineField({
            name: 'visi',
            title: 'Visi',
            type: 'text'
        }),
        defineField({
            name: 'misi',
            title: 'Misi',
            type: 'array',
            of: [{ type: 'string' }]
        }),
        defineField({
            name: 'temaTahunan',
            title: 'Tema Tahunan',
            type: 'string'
        }),
        defineField({
            name: 'ayatTema',
            title: 'Ayat Tema',
            type: 'string'
        }),
        defineField({
            name: 'logo',
            title: 'Logo Gereja',
            type: 'image'
        })
    ]
})