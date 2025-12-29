import { defineType, defineField } from 'sanity'

export const wartaIbadahRow = defineType({
  name: 'wartaIbadahRow',
  title: 'Warta Ibadah',
  type: 'object',
  fields: [
    defineField({
      name: 'nomor',
      title: 'No',
      type: 'number',
      validation: r => r.required().integer().positive()
    }),
    defineField({
      name: 'jenis',
      title: 'Jenis Liturgi',
      type: 'string',
      options: {
        list: [
          { title: 'Nyanyian Pembukaan', value: 'nyanyian_pembukaan' },
          { title: 'Nats Votum', value: 'nats_votum' },
          { title: 'Amin', value: 'amin' },
          { title: 'Nats Pembimbing', value: 'nats_pembimbing' },
          { title: 'Nats Salam', value: 'nats_salam' },
          { title: 'Pengakuan Dosa', value: 'pengakuan_dosa' },
          { title: 'Berita Anugerah', value: 'berita_anugerah' },
          { title: 'Perintah Hidup Baru', value: 'perintah_hidup_baru' },
          { title: 'Pembacaan Alkitab', value: 'pembacaan_alkitab' },
          { title: 'Respon Jemaat', value: 'respon' },
          { title: 'Doksologi', value: 'doksologi' },
          { title: 'Persembahan', value: 'persembahan' },
          { title: 'Pengutusan', value: 'pengutusan' },
          { title: 'Berkat', value: 'berkat' }
        ],
        layout: 'dropdown'
      },
      validation: r => r.required()
    }),
    defineField({
      name: 'uraian',
      title: 'Uraian',
      type: 'string',
      validation: r => r.required()
    }),
    defineField({
      name: 'referensi',
      title: 'Ayat / Lagu',
      type: 'string',
      description: 'Contoh: GB 276:1–2 / Roma 10:1–11'
    })
  ],
  preview: {
    select: {
      nomor: 'nomor',
      uraian: 'uraian',
      referensi: 'referensi'
    },
    prepare({ nomor, uraian, referensi }) {
      return {
        title: `${nomor}. ${uraian}`,
        subtitle: referensi
      }
    }
  }
})