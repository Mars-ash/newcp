import { collection, config, fields, singleton } from '@keystatic/core';

/*
 * Keystatic, the CMS at /keystatic (PRD §9–10), written for BMI's admin staff. The site is in Indonesian
 * only, so every text is one field. Each menu entry is named after the page it fills, Home's sections carry
 * the numbers the illustrated CMS guide uses (1–8, top to bottom), every field says where it shows
 * ("Tampil di: …"), and each entry has Keystatic's Preview button, which opens the page it fills.
 */

type TextOpts = { max?: number; multiline?: boolean; where?: string; note?: string };

/** A field description: "Tampil di: …" and an optional note. */
function describe(where?: string, note?: string) {
  return [where && `Tampil di: ${where}.`, note].filter(Boolean).join(' ') || undefined;
}

/** Required text. `max` is the scene-safe character limit, so an edit cannot break a scene's layout. */
function t(label: string, { max, multiline, where, note }: TextOpts = {}) {
  return fields.text({
    label,
    multiline,
    description: describe(where, note),
    validation: { isRequired: true, length: { min: 1, max } },
  });
}

/** Text that may be left empty. */
function tOptional(label: string, { max, multiline, where, note }: TextOpts = {}) {
  return fields.text({ label, multiline, description: describe(where, note), validation: { length: { max } } });
}

/** The text a screen reader reads for a photo. */
function alt() {
  return t('Deskripsi foto', {
    max: 120,
    note: 'Tidak terlihat di halaman: dibacakan untuk pengunjung tunanetra dan dibaca Google. Jelaskan isi foto dalam satu kalimat.',
  });
}

/** Required image in src/assets/images/<folder>, read through Astro's image() helper. */
function imageField(label: string, folder: string, description?: string) {
  return fields.image({
    label,
    description,
    directory: `src/assets/images/${folder}`,
    publicPath: `@assets/images/${folder}/`,
    validation: { isRequired: true },
  });
}

/** File name of a collection entry (the URL segment for facility pages and product categories). */
function ref() {
  return fields.slug({
    name: {
      label: 'Nama internal (tidak tampil di situs)',
      validation: { isRequired: true, length: { max: 60 } },
    },
    slug: { label: 'Nama file / alamat', description: 'Huruf kecil dan tanda hubung, mis. komponen-mobil. Jangan diubah setelah tayang.' },
  });
}

/** Title and lead of an inner page; `page` names it in the descriptions. */
function pageHead(page: string, { inMenu = false } = {}) {
  return {
    title: t('Judul halaman', {
      max: 48,
      where: `${page}, judul besar di foto pembuka${inMenu ? ', nama halaman di menu atas' : ''}, dan judul tab browser`,
    }),
    lead: t('Kalimat pembuka', {
      multiline: true,
      max: 180,
      where: `${page}, di bawah judul di foto pembuka; juga ringkasan halaman di hasil Google`,
    }),
  };
}

/** A machine row in the facilities tables. */
function machineRow(extra = {}) {
  return fields.object({
    ...extra,
    name: t('Nama mesin', { max: 40, where: 'kolom pertama tabel' }),
    detail: tOptional('Keterangan (opsional)', { max: 80, where: 'di bawah nama mesin, huruf kecil' }),
    count: fields.integer({ label: 'Jumlah', description: 'Tampil di: kolom kanan tabel; ikut dijumlahkan di baris Total.', validation: { isRequired: true, min: 1 } }),
  });
}

/*
 * Storage: Keystatic Cloud once PUBLIC_KEYSTATIC_CLOUD_PROJECT ("team/project") is set
 * (Vercel env + .env); local files otherwise, for development.
 */
const cloudProject = import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT as string | undefined;

export default config({
  storage: cloudProject ? { kind: 'cloud' } : { kind: 'local' },
  ...(cloudProject ? { cloud: { project: cloudProject } } : {}),

  ui: {
    brand: { name: 'BMI · Website' },
    navigation: {
      'Semua halaman': ['site'],
      Beranda: ['homeScenes', 'processFlow'],
      Perusahaan: ['company', 'history', 'qualityPolicy'],
      Fasilitas: ['facilities', 'facilityPages'],
      Produk: ['productCategories', 'parts'],
    },
  },

  singletons: {
    site: singleton({
      label: 'Kontak & identitas',
      path: 'src/content/singletons/site',
      previewUrl: '/company/#data',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({
          label: 'Nama resmi',
          description: 'Tampil di: header di samping logo, footer, judul tab browser, dan Tentang BMI › Data perusahaan.',
          validation: { isRequired: true },
        }),
        tagline: t('Motto singkat', {
          max: 60,
          where: 'Beranda › 1 Pembuka (baris kecil di bawah tombol), footer di bawah nama, dan Tentang BMI › Motto',
        }),
        phone: fields.text({
          label: 'Telepon',
          description:
            'Tampil di: header (kanan atas), blok kontak di bawah setiap halaman, bar bawah Beranda, footer, dan Tentang BMI › Data perusahaan. Format internasional, mis. +62 21 8260 7603.',
          validation: { isRequired: true, pattern: { regex: /^\+[0-9 ]{8,20}$/, message: 'Gunakan format +62 …' } },
        }),
        email: fields.text({
          label: 'Email untuk permintaan penawaran',
          description:
            'Tampil di: blok kontak di bawah setiap halaman (tombol email membuka alamat ini), footer, dan Tentang BMI › Data perusahaan. Permintaan penawaran dari pengunjung dikirim ke sini.',
          validation: { isRequired: true },
        }),
        address: fields.text({
          label: 'Alamat',
          multiline: true,
          description: 'Tampil di: footer, Tentang BMI › Data perusahaan, dan tautan peta di Tentang BMI › Lokasi.',
          validation: { isRequired: true },
        }),
        hours: t('Jam kerja', { max: 60, where: 'footer dan Tentang BMI › Data perusahaan' }),
      },
    }),

    homeScenes: singleton({
      label: 'Bagian 1, 2, 4–8',
      path: 'src/content/singletons/home-scenes',
      previewUrl: '/',
      format: { data: 'yaml' },
      schema: {
        hero: fields.object(
          {
            title: t('Judul utama', { max: 90, where: 'Beranda, huruf paling besar di atas foto; juga judul tab browser' }),
            lead: t('Kalimat pendukung', {
              multiline: true,
              max: 110,
              where: 'Beranda, di bawah judul utama; juga ringkasan halaman di hasil Google',
            }),
            photo: imageField('Foto latar', 'home', 'Foto pabrik di belakang judul. Lebar minimal 2000 px.'),
            alt: alt(),
          },
          { label: '1 · Pembuka (paling atas)', description: 'Bagian pertama Beranda: judul besar di atas foto pabrik.' },
        ),
        numbersHeading: t('2 · Angka: judul bagian', { max: 32, where: 'Beranda, judul di atas empat angka besar' }),
        numbers: fields.array(
          fields.object({
            value: fields.number({
              label: 'Angka',
              description: 'Pakai titik untuk desimal, mis. 1.4 (di situs tampil 1,4). Tahun, mis. 2005, tampil apa adanya.',
              step: 0.1,
              validation: { isRequired: true, min: 0 },
            }),
            prefix: fields.text({ label: 'Awalan (opsional, mis. ±)', validation: { length: { max: 2 } } }),
            unit: fields.text({ label: 'Satuan (opsional, mis. ha)', validation: { length: { max: 4 } } }),
            label: t('Keterangan', { max: 40, where: 'di bawah angkanya' }),
          }),
          {
            label: '2 · Angka (tepat 4)',
            description: 'Tampil di: Beranda › 2 Angka, dan baris angka di foto pembuka Tentang BMI.',
            itemLabel: (props) => `${props.fields.prefix.value}${props.fields.value.value ?? ''} ${props.fields.unit.value}`.trim() || 'Angka',
            validation: { length: { min: 4, max: 4 } },
          },
        ),
        capabilities: fields.object(
          {
            heading: t('Judul', { max: 48, where: 'Beranda › 4, judul di atas kartu' }),
            intro: t('Pengantar', { multiline: true, max: 140, where: 'Beranda › 4, di bawah judul' }),
            panels: fields.array(
              fields.object({
                title: t('Nama kapabilitas', { max: 28, where: 'judul kartu' }),
                body: t('Keterangan', { multiline: true, max: 130, where: 'teks kartu, di bawah judulnya' }),
                specs: fields.array(t('Spesifikasi singkat', { max: 22 }), {
                  label: 'Spesifikasi (1–4)',
                  description: 'Tampil di: baris pendek di kartu, mis. "32 mesin press".',
                  itemLabel: (props) => props.value || 'Spesifikasi',
                  validation: { length: { min: 1, max: 4 } },
                }),
                photo: imageField('Foto kartu', 'capabilities', 'Lebar minimal 1200 px disarankan.'),
                alt: alt(),
                link: fields.select({
                  label: 'Tujuan tautan "Lihat mesinnya"',
                  description: 'Halaman Fasilitas yang dibuka saat tautan di kartu ini diklik.',
                  options: [
                    { label: 'Lini produksi › press per kapasitas', value: 'stamping' },
                    { label: 'Lini produksi › forming', value: 'forming' },
                    { label: 'Lini produksi › wire forming', value: 'wire' },
                    { label: 'Lini produksi › welding', value: 'welding' },
                    { label: 'Lini produksi › tapping', value: 'tapping' },
                    { label: 'Tooling & engineering', value: 'tooling' },
                    { label: 'Measuring & quality control', value: 'quality' },
                    { label: 'Plant & support', value: 'plant' },
                  ],
                  defaultValue: 'stamping',
                }),
              }),
              {
                label: 'Kartu (3–6)',
                description: 'Satu kartu per kapabilitas; kartu bertumpuk satu per satu saat di-scroll.',
                itemLabel: (props) => props.fields.title.value || 'Kartu',
                validation: { length: { min: 3, max: 6 } },
              },
            ),
          },
          {
            label: '4 · Kapabilitas (kartu bertumpuk)',
            description: 'Bagian ke-4 Beranda. Bagian 3 (alur produksi) diedit di menu Beranda › Bagian 3 · Alur produksi.',
          },
        ),
        quality: fields.object(
          {
            heading: t('Judul', { max: 48, where: 'Beranda › 5, judul bagian' }),
            intro: t('Pengantar', { multiline: true, max: 160, where: 'Beranda › 5, di bawah judul' }),
            steps: fields.array(
              fields.object({
                title: t('Nama alat / tahap', { max: 28, where: 'judul di samping foto' }),
                body: t('Keterangan', { multiline: true, max: 120, where: 'di bawah nama alat' }),
                photo: imageField('Foto', 'quality', 'Lebar minimal 1200 px disarankan.'),
                alt: alt(),
              }),
              {
                label: 'Tahap pemeriksaan (tepat 3)',
                description: 'Foto dan teksnya berganti satu per satu saat di-scroll.',
                itemLabel: (props) => props.fields.title.value || 'Tahap',
                validation: { length: { min: 3, max: 3 } },
              },
            ),
            badges: fields.array(
              fields.object({
                name: fields.text({
                  label: 'Nama sertifikat',
                  description: 'Mis. ISO 9001:2015. Tampil di semua tempat yang disebut di atas.',
                  validation: { isRequired: true, length: { max: 24 } },
                }),
                detail: t('Keterangan singkat', { max: 40, where: 'Beranda › 5, di bawah nama sertifikat' }),
                issuer: fields.text({
                  label: 'Penerbit (opsional)',
                  description: 'Tampil di: tabel sertifikat di Perusahaan › Kebijakan mutu.',
                  validation: { length: { max: 80 } },
                }),
                number: fields.text({
                  label: 'Nomor sertifikat (opsional)',
                  description: 'Tampil di: tabel sertifikat di Perusahaan › Kebijakan mutu.',
                  validation: { length: { max: 40 } },
                }),
                since: fields.integer({
                  label: 'Tahun pertama kali tersertifikasi (opsional)',
                  description:
                    'Tampil di: Beranda › 5, tabel sertifikat, dan angka "sejak" di foto pembuka Sejarah, Kebijakan mutu serta Measuring & quality control.',
                  validation: { min: 1900, max: 2100 },
                }),
                validUntil: fields.date({
                  label: 'Berlaku sampai (opsional)',
                  description: 'Tampil di: Beranda › 5, tabel sertifikat, dan foto pembuka Sejarah.',
                }),
                scope: tOptional('Ruang lingkup (opsional)', {
                  multiline: true,
                  max: 160,
                  where: 'Beranda › 5, dan Kebijakan mutu di bawah tabel sertifikat',
                }),
              }),
              {
                label: 'Sertifikat (maks. 4)',
                description:
                  'Satu data untuk beberapa tempat. Tampil di: Beranda › 5 Kualitas, Perusahaan › Kebijakan mutu (tabel sertifikat), footer semua halaman, dan foto pembuka Sejarah serta Measuring & quality control.',
                itemLabel: (props) => props.fields.name.value || 'Sertifikat',
                validation: { length: { max: 4 } },
              },
            ),
          },
          { label: '5 · Kualitas (foto berganti)', description: 'Bagian ke-5 Beranda, termasuk data sertifikat yang dipakai di halaman lain.' },
        ),
        part: fields.object(
          {
            heading: t('Judul', { max: 48, where: 'Beranda › 6, judul di samping part' }),
            body: t('Keterangan', { multiline: true, max: 140, where: 'Beranda › 6, di bawah judul' }),
            poster: imageField(
              'Gambar part',
              'part',
              'Gambar diam yang tampil sebelum model 3D siap, atau di perangkat tanpa 3D. Model 3D-nya sendiri tidak diganti dari sini.',
            ),
            alt: alt(),
          },
          { label: '6 · Part 3D', description: 'Bagian ke-6 Beranda: part yang berputar saat di-scroll.' },
        ),
        trustedBy: fields.object(
          {
            heading: t('Judul', { max: 32, where: 'Beranda › 7, judul di atas daftar nama' }),
            note: t('Keterangan kecil', { max: 48, where: 'Beranda › 7, di bawah judul' }),
            names: fields.array(
              fields.text({ label: 'Nama pelanggan', validation: { isRequired: true, length: { max: 48 } } }),
              {
                label: 'Pelanggan (2–12)',
                description: 'Tampil di: Beranda › 7, sebagai teks (tanpa logo).',
                itemLabel: (props) => props.value || 'Pelanggan',
                validation: { length: { min: 2, max: 12 } },
              },
            ),
          },
          { label: '7 · Pelanggan', description: 'Bagian ke-7 Beranda.' },
        ),
        cta: fields.object(
          {
            heading: t('Judul ajakan', { max: 48, where: 'blok gelap paling bawah, judul besar' }),
            body: t('Kalimat ajakan', { multiline: true, max: 120, where: 'blok gelap paling bawah, di bawah judul' }),
            checklist: fields.array(t('Poin', { max: 60 }), {
              label: 'Yang perlu disertakan dalam email (maks. 5)',
              description: 'Tampil di: blok gelap paling bawah, daftar di bawah tombol email. Juga diisikan ke draf email pengunjung.',
              itemLabel: (props) => props.value || 'Poin',
              validation: { length: { max: 5 } },
            }),
          },
          {
            label: '8 · Ajakan penawaran (semua halaman)',
            description: 'Blok gelap paling bawah, tepat di atas footer. Tampil di semua halaman, bukan cuma Beranda.',
          },
        ),
      },
    }),

    processFlow: singleton({
      label: 'Bagian 3 · Alur produksi',
      path: 'src/content/singletons/process-flow',
      previewUrl: '/#coil-to-delivery',
      format: { data: 'yaml' },
      schema: {
        heading: t('Judul', { max: 48, where: 'Beranda › 3, judul di atas rel tahapan' }),
        intro: t('Pengantar', { multiline: true, max: 160, where: 'Beranda › 3, di samping judul' }),
        steps: fields.array(
          fields.object({
            title: t('Nama tahap', { max: 28, where: 'judul kartu, di bawah foto' }),
            body: t('Keterangan', { multiline: true, max: 130, where: 'teks kartu, di bawah nama tahap' }),
            photo: imageField('Foto', 'process', 'Dipotong 3:2. Lebar minimal 1200 px disarankan.'),
            alt: alt(),
          }),
          {
            label: 'Tahap (tepat 5)',
            description: 'Lima kartu foto yang bergeser saat di-scroll, urut dari bahan baku sampai pengiriman.',
            itemLabel: (props) => props.fields.title.value || 'Tahap',
            validation: { length: { min: 5, max: 5 } },
          },
        ),
      },
    }),

    company: singleton({
      label: 'Tentang BMI',
      path: 'src/content/singletons/company',
      previewUrl: '/company/',
      format: { data: 'yaml' },
      schema: {
        ...pageHead('Tentang BMI', { inMenu: true }),
        overview: fields.array(t('Paragraf', { multiline: true, max: 320 }), {
          label: 'Profil perusahaan (1–4 paragraf)',
          description: 'Tampil di: Tentang BMI › Profil perusahaan, di samping foto.',
          itemLabel: (props) => props.value.slice(0, 60) || 'Paragraf',
          validation: { length: { min: 1, max: 4 } },
        }),
        motto: t('Motto', { multiline: true, max: 160, where: 'Tentang BMI › Motto, kalimat besar' }),
        outline: fields.array(
          fields.object({
            label: t('Label', { max: 24, where: 'kolom kiri' }),
            value: t('Isi', { multiline: true, max: 140, where: 'kolom kanan' }),
          }),
          {
            label: 'Data perusahaan (1–10 baris)',
            description:
              'Tampil di: Tentang BMI › Data perusahaan, di bawah nama resmi. Nama, alamat, telepon, email dan jam kerja otomatis diambil dari "Kontak & identitas", jangan ditulis lagi di sini.',
            itemLabel: (props) => props.fields.label.value || 'Baris',
            validation: { length: { min: 1, max: 10 } },
          },
        ),
      },
    }),

    history: singleton({
      label: 'Sejarah',
      path: 'src/content/singletons/history',
      previewUrl: '/company/history/',
      format: { data: 'yaml' },
      schema: {
        ...pageHead('Sejarah', { inMenu: true }),
        milestones: fields.array(
          fields.object({
            year: fields.integer({ label: 'Tahun', description: 'Tampil di: kolom kiri linimasa.', validation: { isRequired: true, min: 1900, max: 2100 } }),
            when: t('Tanggal', {
              max: 24,
              where: 'di bawah tahun',
              note: 'Mis. 8 Juli 2010. Kalau hanya tahunnya yang diketahui, tulis tahunnya saja: tidak akan tampil dua kali.',
            }),
            title: t('Judul', { max: 48, where: 'kolom kanan linimasa, huruf tebal' }),
            body: t('Keterangan', { multiline: true, max: 220, where: 'di bawah judul peristiwa' }),
          }),
          {
            label: 'Peristiwa (urut dari yang paling lama)',
            description: 'Tampil di: Sejarah › Linimasa, satu baris per peristiwa.',
            itemLabel: (props) => `${props.fields.year.value ?? ''} · ${props.fields.title.value}`,
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),

    qualityPolicy: singleton({
      label: 'Kebijakan mutu',
      path: 'src/content/singletons/quality-policy',
      previewUrl: '/company/quality/',
      format: { data: 'yaml' },
      schema: {
        ...pageHead('Kebijakan mutu', { inMenu: true }),
        points: fields.array(t('Poin', { multiline: true, max: 220 }), {
          label: 'Poin kebijakan (tepat 5)',
          description:
            'Tampil di: Kebijakan mutu, daftar bernomor. Sertifikat tidak diedit di sini, tapi di Beranda › Bagian 1, 2, 4–8 › 5 · Kualitas › Sertifikat.',
          itemLabel: (props) => props.value.slice(0, 60) || 'Poin',
          validation: { length: { min: 5, max: 5 } },
        }),
      },
    }),

    facilities: singleton({
      label: 'Ringkasan & tabel mesin',
      path: 'src/content/singletons/facilities',
      previewUrl: '/facilities/#mesin',
      format: { data: 'yaml' },
      schema: {
        ...pageHead('Fasilitas (halaman ringkasan)'),
        stamping: fields.array(
          fields.object({
            tons: fields.integer({ label: 'Kapasitas (ton)', validation: { isRequired: true, min: 1 } }),
            count: fields.integer({ label: 'Jumlah press', validation: { isRequired: true, min: 1 } }),
          }),
          {
            label: 'Press per kapasitas',
            description:
              'Tampil di: Lini produksi › grafik "Press per kapasitas" (kalimat di atas grafik ikut berubah), dan rentang tonase di foto pembuka Lini produksi dan halaman Produk. Totalnya harus sama dengan baris "stamping" di Mesin produksi.',
            itemLabel: (props) => `${props.fields.tons.value ?? ''} ton × ${props.fields.count.value ?? ''}`,
            validation: { length: { min: 1 } },
          },
        ),
        production: fields.array(
          machineRow({
            key: fields.text({
              label: 'Kode baris',
              description: 'Jangan diubah: stamping, forming, welding, tapping, handlebar, sorting. Dipakai untuk tautan dan angka di halaman lain.',
              validation: { isRequired: true, length: { max: 20 } },
            }),
          }),
          {
            label: 'Mesin produksi',
            description:
              'Tampil di: Fasilitas › Ringkasan mesin (tabel Produksi), dan angka di foto pembuka Fasilitas, Lini produksi dan halaman Produk.',
            itemLabel: (props) => `${props.fields.name.value} · ${props.fields.count.value ?? ''}`,
            validation: { length: { min: 1 } },
          },
        ),
        welding: fields.array(machineRow(), {
          label: 'Rincian mesin las',
          description:
            'Tampil di: Lini produksi › bagian welding (tabel rincian). Totalnya harus sama dengan baris "welding" di Mesin produksi. Mesin yang namanya mengandung "robot" dihitung sebagai robot.',
          itemLabel: (props) => `${props.fields.name.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        workshop: fields.array(machineRow(), {
          label: 'Workshop dies',
          description: 'Tampil di: Fasilitas › Ringkasan mesin (tabel Workshop dies), dan Tooling & engineering (foto pembuka dan tabel).',
          itemLabel: (props) => `${props.fields.name.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        support: fields.array(machineRow(), {
          label: 'Pendukung',
          description: 'Tampil di: Fasilitas › Ringkasan mesin (tabel Pendukung). Baris truk juga tampil di foto pembuka Plant & support.',
          itemLabel: (props) => `${props.fields.name.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        measuring: fields.array(fields.object({ name: t('Alat ukur', { max: 80 }) }), {
          label: 'Alat ukur',
          description: 'Tampil di: Fasilitas › Ringkasan mesin, daftar Alat ukur.',
          itemLabel: (props) => props.fields.name.value || 'Alat ukur',
          validation: { length: { min: 1 } },
        }),
      },
    }),
  },

  collections: {
    facilityPages: collection({
      label: 'Halaman per fasilitas',
      path: 'src/content/facility-pages/*',
      slugField: 'ref',
      previewUrl: '/facilities/{slug}/',
      format: { data: 'yaml' },
      columns: ['order'],
      schema: {
        ref: ref(),
        order: fields.integer({
          label: 'Urutan',
          description: 'Urutan di menu Fasilitas dan di daftar halaman Fasilitas.',
          validation: { isRequired: true },
        }),
        ...pageHead('halaman ini', { inMenu: true }),
        summary: t('Ringkasan', { max: 140, where: 'Fasilitas (halaman ringkasan) › Halaman fasilitas, di bawah nama halaman ini' }),
        buildings: fields.array(
          fields.object({
            n: fields.integer({ label: 'Nomor gedung', validation: { isRequired: true, min: 1 } }),
            uses: tOptional('Kegunaan', { max: 120, where: 'di samping nomor gedung', note: 'Kosongkan kalau belum pasti.' }),
          }),
          {
            label: 'Gedung di denah (khusus Plant & support)',
            description: 'Tampil di: Plant & support › Tata letak, keterangan di samping denah. Jumlah gedung juga ditulis di atas denah.',
            itemLabel: (props) => `Gedung ${props.fields.n.value ?? ''}`,
          },
        ),
        sections: fields.array(
          fields.object({
            key: fields.text({
              label: 'Kode bagian',
              description: 'Huruf kecil, dipakai di alamat (#…) dan tautan dari Beranda. Jangan diubah setelah tayang.',
              validation: { isRequired: true, length: { max: 24 } },
            }),
            title: t('Judul bagian', { max: 48, where: 'judul bagian, dan daftar isi di bawah foto pembuka' }),
            body: t('Isi', { multiline: true, max: 280, where: 'di bawah judul bagian' }),
            facts: fields.array(
              fields.object({ label: t('Label', { max: 24 }), value: t('Isi', { max: 80 }) }),
              {
                label: 'Data singkat (maks. 4)',
                description: 'Tampil di: di bawah isi bagian, pasangan label (kiri) dan isi (kanan).',
                itemLabel: (props) => props.fields.label.value || 'Data',
                validation: { length: { max: 4 } },
              },
            ),
            photos: fields.array(
              fields.object({
                photo: imageField('Foto', 'facilities'),
                alt: alt(),
              }),
              {
                label: 'Foto (maks. 4)',
                description: 'Tampil di: samping teks bagian. Foto pertama tampil besar, sisanya kecil di bawahnya.',
                itemLabel: (props) => props.fields.alt.value || 'Foto',
                validation: { length: { max: 4 } },
              },
            ),
          }),
          {
            label: 'Bagian halaman',
            description: 'Tampil di: halaman ini, berurutan dari atas ke bawah. Posisi foto bergantian kiri dan kanan.',
            itemLabel: (props) => props.fields.title.value || 'Bagian',
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),

    productCategories: collection({
      label: 'Kategori produk',
      path: 'src/content/product-categories/*',
      slugField: 'ref',
      previewUrl: '/products/{slug}/',
      format: { data: 'yaml' },
      columns: ['order'],
      schema: {
        ref: ref(),
        order: fields.integer({
          label: 'Urutan',
          description: 'Urutan di menu Produk, di halaman Produk, dan di tombol filter galeri.',
          validation: { isRequired: true },
        }),
        name: t('Nama kategori', {
          max: 32,
          where: 'menu Produk, judul halaman kategori, daftar di halaman Produk, dan tombol filter galeri',
        }),
        intro: t('Pengantar', {
          multiline: true,
          max: 160,
          where: 'halaman kategori (di bawah judul) dan daftar kategori di halaman Produk',
        }),
        processes: fields.multiselect({
          label: 'Dibuat di',
          description: 'Tampil di: halaman kategori › Dibuat di (tautan ke mesinnya), dan angka mesin di foto pembukanya.',
          options: [
            { label: 'Stamping', value: 'stamping' },
            { label: 'Forming', value: 'forming' },
            { label: 'Welding', value: 'welding' },
            { label: 'Tapping', value: 'tapping' },
            { label: 'Workshop tooling', value: 'tooling' },
          ],
        }),
      },
    }),

    parts: collection({
      label: 'Foto part (galeri)',
      path: 'src/content/parts/*',
      slugField: 'ref',
      previewUrl: '/products/#semua-part',
      format: { data: 'yaml' },
      columns: ['category', 'order'],
      schema: {
        ref: ref(),
        order: fields.integer({ label: 'Urutan di kategorinya', validation: { isRequired: true } }),
        category: fields.relationship({
          label: 'Kategori',
          description: 'Part tampil di galeri halaman kategori ini dan di galeri Produk › Semua part.',
          collection: 'productCategories',
          validation: { isRequired: true },
        }),
        name: t('Nama part', { max: 40, where: 'di bawah foto di galeri, dan saat foto diperbesar' }),
        material: fields.text({
          label: 'Material (opsional, mis. SPHC)',
          description: 'Tampil di: di bawah nama part. Isi bersama tebal, atau kosongkan keduanya.',
          validation: { length: { max: 24 } },
        }),
        thickness: fields.number({
          label: 'Tebal atau diameter kawat, mm (opsional)',
          description: 'Tampil di: di bawah nama part, mis. t 2,3 mm.',
          step: 0.1,
          validation: { min: 0.1 },
        }),
        wire: fields.checkbox({ label: 'Part kawat', description: 'Angka di atas adalah diameter, ditulis Ø 2,0 mm.' }),
        example: fields.checkbox({
          label: 'Spesifikasi masih contoh',
          description: 'Ditandai "contoh" di situs. Matikan setelah material dan tebal sudah sesuai part di foto.',
          defaultValue: true,
        }),
        photo: imageField('Foto part', 'products', 'PNG tanpa latar tampil paling rapi.'),
        alt: alt(),
      },
    }),
  },
});
