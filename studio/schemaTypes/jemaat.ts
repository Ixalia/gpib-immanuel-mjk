import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'jemaat',
    title: 'Data Jemaat & Majelis',
    type: 'document',
    fields: [
        // --- Identitas Utama ---
        defineField({
            name: 'namaLengkap',
            title: 'Nama Lengkap',
            type: 'string',
            validation: Rule => Rule.required()
        }),
        defineField({
            name: 'foto',
            title: 'Foto Profil',
            type: 'image',
            options: { hotspot: true }
        }),
        defineField({
            name: 'noInduk',
            title: 'Nomor Induk Jemaat (Opsional)',
            type: 'string'
        }),

        // --- Jabatan & Peran Gerejawi ---
        defineField({
            name: 'posisiUtama',
            title: 'Posisi / Jabatan Utama',
            type: 'string',
            options: {
                list: [
                    { title: 'Jemaat', value: 'jemaat' },
                    { title: 'Penatua', value: 'penatua' },
                    { title: 'Diaken', value: 'diaken' },
                    { title: 'Pendeta', value: 'pendeta' },
                ],
                layout: 'radio'
            },
            initialValue: 'jemaat'
        }),
        defineField({
            name: 'jabatanLain',
            title: 'Jabatan Tambahan (Stuktural/Fungsional)',
            description: 'Contoh: Ketua Pelkat PA, Sekretaris PHMJ, Bendahara 1',
            type: 'string'
        }),

        // --- Data Gerejawi ---
        defineField({
            name: 'sektor',
            title: 'Sektor / Wilayah',
            type: 'string',
            options: {
                list: ['Sektor 1', 'Sektor 2', 'Sektor 3', 'Sektor 4', 'Sektor 5', 'Sektor 6']
            }
        }),
        defineField({
            name: 'statusKeanggotaan',
            title: 'Status Keanggotaan',
            type: 'string',
            options: {
                list: ['Sidi', 'Baptis Anak', 'Simpatisan / Tamu']
            },
            initialValue: 'Sidi'
        }),

        // --- Informasi Pribadi (Private) ---
        defineField({
            name: 'tempatLahir',
            title: 'Tempat Lahir',
            type: 'string'
        }),
        defineField({
            name: 'tanggalLahir',
            title: 'Tanggal Lahir',
            type: 'date'
        }),
        defineField({
            name: 'jenisKelamin',
            title: 'Jenis Kelamin',
            type: 'string',
            options: { list: ['Laki-laki', 'Perempuan'] }
        }),
        defineField({
            name: 'golonganDarah',
            title: 'Golongan Darah',
            type: 'string',
            options: { list: ['A', 'B', 'AB', 'O'] }
        }),
        defineField({
            name: 'alamat',
            title: 'Alamat Rumah Lengkap',
            type: 'text'
        }),
        defineField({
            name: 'noHP',
            title: 'No HP / WhatsApp',
            type: 'string'
        }),
    ],
    preview: {
        select: {
            title: 'namaLengkap',
            subtitle: 'posisiUtama',
            media: 'foto'
        }
    }
})
