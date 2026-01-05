import { defineQuery } from "next-sanity";

export const CHURCH_PROFILE_QUERY = defineQuery(`*[_type == "churchProfile"][0]{
  namaGereja,
  namaResmiSinode,
  alamatLengkap,
  wilayahPelayanan,
  tahunBerdiri,
  deskripsiSingkat,
  visi,
  misi,
  temaTahunan,
  ayatTema,
  "logoUrl": logo.asset->url
}`);

export const CHURCH_LEADERS_QUERY = defineQuery(`*[_type == "churchLeader"] | order(urutanTampil asc){
  "name": person->namaLengkap,
  jabatan,
  periodePelayanan,
  "fotoUrl": person->foto.asset->url
}`);

export const JADWAL_IBADAH_QUERY = defineQuery(`*[_type == "jadwalIbadah" && aktif == true]{
  namaIbadah,
  kategori,
  hari,
  jamMulai,
  bahasa,
  lokasi,
  onlineLink
}`);

export const TATA_IBADAH_QUERY = defineQuery(`*[_type == "tataIbadah"] | order(tanggalBerlaku desc){
  judul,
  masaGerejawi,
  deskripsi,
  "filePdfUrl": filePDF.asset->url,
  tanggalBerlaku
}`);

export const PELAYANAN_QUERY = defineQuery(`*[_type == "pelayanan"]{
  namaPelayanan,
  kategori,
  deskripsi,
  jadwal,
  penanggungJawab->{
    namaLengkap
  },
  kontakWhatsApp
}`);

export const KHOTBAH_QUERY = defineQuery(`*[_type == "khotbah"] | order(tanggal desc){
  judulKhotbah,
  tanggal,
  pendeta->{
    namaLengkap
  },
  bacaanAlkitab,
  ringkasan,
  videoYouTube
}`);

export const LANDING_PAGE_QUERY = defineQuery(`*[_type == "landingPage"][0]{
  heroSection {
    ...,
    "heroVideo": heroVideo.asset->url
  },
  welcomeSection,
  featuredCards,
  footerCta
}`);

export const EVENTS_QUERY = defineQuery(`*[_type == "wartaIbadah"] | order(tanggal desc)[0...2]{
  _id,
  minggu,
  tanggal,
  tema
}`);

export const UNIT_PROFILE_QUERY = defineQuery(`*[_type == "unitProfile" && slug.current == $slug][0]{
  name,
  category,
  heroTitle,
  "heroImage": heroImage.asset->url,
  "heroVideo": heroVideo.asset->url,
  introTitle,
  introQuote,
  infoCards,
  aboutTitle,
  aboutText,
  header,
  leaders,
  "galleryImages": galleryImages[].asset->url,
  ctaTitle,
  ctaButtonText
}`);

export const CALENDAR_EVENTS_QUERY = defineQuery(`{
  "events": *[_type == "calendarEvent"] {
    title,
    "slug": slug.current,
    date,
    category,
    location,
    description
  },
  "worships": *[_type == "wartaIbadah"] {
    "title": "Ibadah " + minggu,
    "slug": "ibadah-" + tanggal, 
    "date": tanggal + "T" + waktu, 
    "category": "Ibadah Minggu", 
    "liturgicalName": tahunGerejawi,
    "location": "Gedung Gereja",
    "createdAt": _createdAt,
    "tataIbadahFile": tataIbadahFile.asset->url,
    "wartaJemaatFile": wartaJemaatFile.asset->url,
    urutanIbadah,
    roster{
        isGuestPreacher,
        guestPreacherName,
        seragam,
        preacherRef->{namaLengkap, "foto": foto.asset->url},
        liturgos->{namaLengkap, "foto": foto.asset->url},
        pianis->{namaLengkap, "foto": foto.asset->url},
        others[]{
            role,
            person->{namaLengkap, "foto": foto.asset->url}
        }
    }
  }
}`);

export const EVENT_DETAIL_QUERY = defineQuery(`*[_type == "calendarEvent" && slug.current == $slug][0]{
  title,
  date,
  category,
  liturgicalName,
  location,
  description,
  roster{
    isGuestPreacher,
    guestPreacherName,
    preacherRef->{namaLengkap, "foto": foto.asset->url},
    liturgos->{namaLengkap, "foto": foto.asset->url},
    pianis->{namaLengkap, "foto": foto.asset->url},
    others[]{
        role,
        person->{namaLengkap, "foto": foto.asset->url}
    }
  }
}`);
