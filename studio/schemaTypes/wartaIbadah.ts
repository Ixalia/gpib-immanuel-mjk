import { defineType, defineField } from 'sanity'
import { wartaIbadahRow } from './wartaIbadahRow'

export default defineType({
    name: 'wartaIbadah',
    title: 'Warta Ibadah',
    type: 'document',
    fields: [
        defineField({
            name: 'minggu',
            title: 'Hari Minggu',
            type: 'string',
            validation: r => r.required()
        }),
        defineField({
            name: 'tanggal',
            title: 'Tanggal',
            type: 'date',
            validation: r => r.required()
        }),
        defineField({
            name: 'tema',
            title: 'Tema Ibadah',
            type: 'string'
        }),
        defineField({
            name: 'tahunGerejawi',
            title: 'Tahun Gerejawi',
            type: 'string',
            options: {
                list: ['Adven', 'Natal', 'Epifani', 'Pra-Paskah', 'Paskah', 'Pentakosta', 'Akhir Tahun Gerejawi']
            }
        }),
        defineField({
            name: 'urutanIbadah',
            title: 'Urutan Tata Ibadah',
            type: 'array',
            of: [{ type: 'wartaIbadahRow' }],
            validation: r => r.required().min(10)
        }),
        defineField({
            name: 'filePDF',
            title: 'File PDF Resmi',
            type: 'file',
            options: { accept: 'application/pdf' }
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: ['Draft', 'Disetujui PHMJ', 'Final']
            },
            initialValue: 'Draft'
        })
    ],
    preview: {
        select: {
            title: 'minggu',
            subtitle: 'tanggal'
        }
    }
})