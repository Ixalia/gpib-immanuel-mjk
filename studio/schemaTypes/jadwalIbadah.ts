import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'jadwalIbadah',
    title: 'Jadwal Ibadah',
    type: 'document',
    fields: [
        defineField({
            name: 'namaIbadah',
            title: 'Nama Ibadah',
            type: 'string',
            validation: R => R.required()
        }),
        defineField({
            name: 'kategori',
            title: 'Kategori',
            type: 'string',
            options: {
                list: [
                    'Minggu',
                    'Kategorial',
                    'Khusus'
                ]
            }
        }),
        defineField({
            name: 'hari',
            title: 'Hari',
            type: 'string',
            options: {
                list: [
                    'Minggu',
                    'Senin',
                    'Selasa',
                    'Rabu',
                    'Kamis',
                    'Jumat',
                    'Sabtu'
                ]
            }
        }),
        defineField({
            name: 'jamMulai',
            title: 'Jam Mulai',
            type: 'string'
        }),
        defineField({
            name: 'bahasa',
            title: 'Bahasa',
            type: 'string',
            options: {
                list: [
                    'Indonesia',
                    'Jawa',
                    'Inggris',
                    'Campuran'
                ]
            }
        }),
        defineField({
            name: 'lokasi',
            title: 'Lokasi',
            type: 'string'
        }),
        defineField({
            name: 'onlineLink',
            title: 'Link Online',
            type: 'url'
        }),
        defineField({
            name: 'aktif',
            title: 'Aktif',
            type: 'boolean',
            initialValue: true
        })
    ]
})