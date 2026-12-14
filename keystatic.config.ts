import { collection, config, fields, singleton } from '@keystatic/core';

/**
 * Bilingual text field (PRD §9–10): one input per language, both required.
 * `max` is the scene-safe character limit, so staff edits cannot break a scene layout.
 */
function t(label: string, opts: { max?: number; multiline?: boolean } = {}) {
  const text = (lang: string) =>
    fields.text({
      label: `${label} (${lang})`,
      multiline: opts.multiline,
      validation: { isRequired: true, length: { min: 1, max: opts.max } },
    });
  return fields.object(
    { id: text('ID'), en: text('EN') },
    { label, layout: [6, 6] },
  );
}

/** Bilingual text that may be left empty (both languages, or neither: checked by the content schema). */
function tOptional(label: string, opts: { max?: number; multiline?: boolean } = {}) {
  const text = (lang: string) =>
    fields.text({ label: `${label} (${lang})`, multiline: opts.multiline, validation: { length: { max: opts.max } } });
  return fields.object({ id: text('ID'), en: text('EN') }, { label, layout: [6, 6] });
}

/** Required image in src/assets/images/<folder>, read through Astro's image() helper. */
function imageField(label: string, folder: string) {
  return fields.image({
    label,
    directory: `src/assets/images/${folder}`,
    publicPath: `@assets/images/${folder}/`,
    validation: { isRequired: true },
  });
}

/**
 * File name of a collection entry (the URL segment for facility pages and product categories).
 * Not shown on the site; the visible name is the bilingual field below it.
 */
function ref() {
  return fields.slug({
    name: {
      label: 'Nama internal (tidak tampil di situs)',
      validation: { isRequired: true, length: { max: 60 } },
    },
    slug: { label: 'Nama file / alamat', description: 'Huruf kecil dan tanda hubung, mis. komponen-mobil. Jangan diubah setelah tayang.' },
  });
}

/** Title and lead shared by every inner page. */
function pageHead() {
  return { title: t('Judul halaman', { max: 48 }), lead: t('Kalimat pembuka', { multiline: true, max: 180 }) };
}

/** A machine row in the facilities tables. */
function machineRow(extra = {}) {
  return fields.object({
    ...extra,
    name: t('Nama mesin', { max: 40 }),
    detail: tOptional('Keterangan (opsional)', { max: 80 }),
    count: fields.integer({ label: 'Jumlah', validation: { isRequired: true, min: 1 } }),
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
      Umum: ['site'],
      Beranda: ['homeScenes', 'processFlow'],
      Perusahaan: ['company', 'history', 'qualityPolicy'],
      Fasilitas: ['facilities', 'facilityPages'],
      Produk: ['productCategories', 'parts'],
    },
  },

  singletons: {
    site: singleton({
      label: 'Info perusahaan',
      path: 'src/content/singletons/site',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Nama resmi', validation: { isRequired: true } }),
        tagline: t('Motto', { max: 60 }),
        phone: fields.text({
          label: 'Telepon (format internasional, mis. +62 21 8260 7603)',
          validation: { isRequired: true, pattern: { regex: /^\+[0-9 ]{8,20}$/, message: 'Gunakan format +62 …' } },
        }),
        email: fields.text({ label: 'Email untuk RFQ', validation: { isRequired: true } }),
        address: fields.text({ label: 'Alamat', multiline: true, validation: { isRequired: true } }),
        hours: t('Jam kerja', { max: 60 }),
      },
    }),

    homeScenes: singleton({
      label: 'Beranda (semua bagian kecuali alur produksi)',
      path: 'src/content/singletons/home-scenes',
      format: { data: 'yaml' },
      schema: {
        hero: fields.object(
          {
            title: t('Judul utama', { max: 90 }),
            lead: t('Kalimat pendukung', { multiline: true, max: 110 }),
            photo: imageField('Foto latar (lebar minimal 2000 px)', 'home'),
            alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
          },
          { label: 'Hero (bagian paling atas)' },
        ),
        numbersHeading: t('Judul bagian angka', { max: 32 }),
        numbers: fields.array(
          fields.object({
            value: fields.number({
              label: 'Angka (pakai titik untuk desimal, mis. 1.4)',
              step: 0.1,
              validation: { isRequired: true, min: 0 },
            }),
            prefix: fields.text({ label: 'Awalan (opsional, mis. ±)', validation: { length: { max: 2 } } }),
            unit: fields.text({ label: 'Satuan (opsional, mis. ha)', validation: { length: { max: 4 } } }),
            label: t('Keterangan', { max: 40 }),
          }),
          {
            label: 'Angka (harus tepat 4)',
            itemLabel: (props) => `${props.fields.prefix.value}${props.fields.value.value ?? ''} ${props.fields.unit.value}`.trim() || 'Angka',
            validation: { length: { min: 4, max: 4 } },
          },
        ),
        capabilities: fields.object(
          {
            heading: t('Judul', { max: 48 }),
            intro: t('Pengantar', { multiline: true, max: 140 }),
            panels: fields.array(
              fields.object({
                title: t('Nama kapabilitas', { max: 28 }),
                body: t('Keterangan', { multiline: true, max: 130 }),
                specs: fields.array(t('Spesifikasi singkat', { max: 22 }), {
                  label: 'Spesifikasi (1–4)',
                  itemLabel: (props) => props.fields.id.value || 'Spesifikasi',
                  validation: { length: { min: 1, max: 4 } },
                }),
                photo: fields.image({
                  label: 'Foto (lebar minimal 1200 px disarankan)',
                  directory: 'src/assets/images/capabilities',
                  publicPath: '@assets/images/capabilities/',
                  validation: { isRequired: true },
                }),
                alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
                link: fields.select({
                  label: 'Tautan "Lihat mesinnya" ke',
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
                label: 'Panel (3–6)',
                itemLabel: (props) => props.fields.title.fields.id.value || 'Panel',
                validation: { length: { min: 3, max: 6 } },
              },
            ),
          },
          { label: 'Kapabilitas (adegan kartu bertumpuk)' },
        ),
        quality: fields.object(
          {
            heading: t('Judul', { max: 48 }),
            intro: t('Pengantar', { multiline: true, max: 160 }),
            steps: fields.array(
              fields.object({
                title: t('Nama alat / tahap', { max: 28 }),
                body: t('Keterangan', { multiline: true, max: 120 }),
                photo: imageField('Foto (lebar minimal 1200 px disarankan)', 'quality'),
                alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
              }),
              {
                label: 'Tahap pemeriksaan (harus tepat 3)',
                itemLabel: (props) => props.fields.title.fields.id.value || 'Tahap',
                validation: { length: { min: 3, max: 3 } },
              },
            ),
            badges: fields.array(
              fields.object({
                name: fields.text({ label: 'Nama sertifikat, mis. ISO 9001:2015', validation: { isRequired: true, length: { max: 24 } } }),
                detail: t('Keterangan singkat', { max: 40 }),
                issuer: fields.text({ label: 'Penerbit (opsional, tampil di halaman Kebijakan Mutu)', validation: { length: { max: 80 } } }),
                number: fields.text({ label: 'Nomor sertifikat (opsional)', validation: { length: { max: 40 } } }),
                since: fields.integer({ label: 'Tahun pertama kali tersertifikasi (opsional)', validation: { min: 1900, max: 2100 } }),
                validUntil: fields.date({ label: 'Berlaku sampai (opsional)' }),
                scope: tOptional('Ruang lingkup (opsional)', { multiline: true, max: 160 }),
              }),
              {
                label: 'Sertifikat (maks. 4)',
                itemLabel: (props) => props.fields.name.value || 'Sertifikat',
                validation: { length: { max: 4 } },
              },
            ),
          },
          { label: 'Kualitas (foto berganti)' },
        ),
        part: fields.object(
          {
            heading: t('Judul', { max: 48 }),
            body: t('Keterangan', { multiline: true, max: 140 }),
            poster: imageField('Gambar part (tampil sebelum 3D siap, atau tanpa 3D)', 'part'),
            alt: t('Deskripsi gambar untuk pembaca layar', { max: 120 }),
          },
          { label: 'Part 3D' },
        ),
        trustedBy: fields.object(
          {
            heading: t('Judul', { max: 32 }),
            note: t('Keterangan kecil', { max: 48 }),
            names: fields.array(
              fields.text({ label: 'Nama pelanggan', validation: { isRequired: true, length: { max: 48 } } }),
              {
                label: 'Pelanggan (2–12, teks saja)',
                itemLabel: (props) => props.value || 'Pelanggan',
                validation: { length: { min: 2, max: 12 } },
              },
            ),
          },
          { label: 'Pelanggan' },
        ),
        cta: fields.object(
          {
            heading: t('Judul ajakan', { max: 48 }),
            body: t('Kalimat ajakan', { multiline: true, max: 120 }),
            checklist: fields.array(t('Poin', { max: 60 }), {
              label: 'Yang perlu disertakan dalam email (maks. 5)',
              itemLabel: (props) => props.fields.id.value || 'Poin',
              validation: { length: { max: 5 } },
            }),
          },
          { label: 'Ajakan penawaran (di atas kontak)' },
        ),
      },
    }),

    processFlow: singleton({
      label: 'Alur produksi (adegan "Coil to Delivery")',
      path: 'src/content/singletons/process-flow',
      format: { data: 'yaml' },
      schema: {
        heading: t('Judul', { max: 48 }),
        intro: t('Pengantar', { multiline: true, max: 160 }),
        steps: fields.array(
          fields.object({
            title: t('Nama tahap', { max: 28 }),
            body: t('Keterangan', { multiline: true, max: 130 }),
            photo: fields.image({
              label: 'Foto (dipotong 3:2, lebar minimal 1200 px disarankan)',
              directory: 'src/assets/images/process',
              publicPath: '@assets/images/process/',
              validation: { isRequired: true },
            }),
            alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
          }),
          {
            label: 'Tahap (harus tepat 5)',
            itemLabel: (props) => props.fields.title.fields.id.value || 'Tahap',
            validation: { length: { min: 5, max: 5 } },
          },
        ),
      },
    }),

    company: singleton({
      label: 'Tentang BMI',
      path: 'src/content/singletons/company',
      format: { data: 'yaml' },
      schema: {
        ...pageHead(),
        overview: fields.array(t('Paragraf', { multiline: true, max: 320 }), {
          label: 'Profil perusahaan (1–4 paragraf)',
          itemLabel: (props) => props.fields.id.value.slice(0, 60) || 'Paragraf',
          validation: { length: { min: 1, max: 4 } },
        }),
        motto: t('Motto', { multiline: true, max: 160 }),
        outline: fields.array(
          fields.object({ label: t('Label', { max: 24 }), value: t('Isi', { multiline: true, max: 140 }) }),
          {
            label: 'Data perusahaan (1–10 baris)',
            itemLabel: (props) => props.fields.label.fields.id.value || 'Baris',
            validation: { length: { min: 1, max: 10 } },
          },
        ),
      },
    }),

    history: singleton({
      label: 'Sejarah',
      path: 'src/content/singletons/history',
      format: { data: 'yaml' },
      schema: {
        ...pageHead(),
        milestones: fields.array(
          fields.object({
            year: fields.integer({ label: 'Tahun', validation: { isRequired: true, min: 1900, max: 2100 } }),
            when: t('Tanggal (mis. 8 Juli 2010, atau tahunnya saja)', { max: 24 }),
            title: t('Judul', { max: 48 }),
            body: t('Keterangan', { multiline: true, max: 220 }),
          }),
          {
            label: 'Peristiwa (urut dari yang paling lama)',
            itemLabel: (props) => `${props.fields.year.value ?? ''} · ${props.fields.title.fields.id.value}`,
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),

    qualityPolicy: singleton({
      label: 'Kebijakan mutu',
      path: 'src/content/singletons/quality-policy',
      format: { data: 'yaml' },
      schema: {
        ...pageHead(),
        points: fields.array(t('Poin', { multiline: true, max: 220 }), {
          label: 'Poin kebijakan (harus tepat 5). Sertifikat diedit di Beranda › Kualitas.',
          itemLabel: (props) => props.fields.id.value.slice(0, 60) || 'Poin',
          validation: { length: { min: 5, max: 5 } },
        }),
      },
    }),

    facilities: singleton({
      label: 'Ringkasan fasilitas dan tabel mesin',
      path: 'src/content/singletons/facilities',
      format: { data: 'yaml' },
      schema: {
        ...pageHead(),
        stamping: fields.array(
          fields.object({
            tons: fields.integer({ label: 'Kapasitas (ton)', validation: { isRequired: true, min: 1 } }),
            count: fields.integer({ label: 'Jumlah press', validation: { isRequired: true, min: 1 } }),
          }),
          {
            label: 'Press per kapasitas (totalnya harus sama dengan baris "stamping" di tabel produksi)',
            itemLabel: (props) => `${props.fields.tons.value ?? ''} ton × ${props.fields.count.value ?? ''}`,
            validation: { length: { min: 1 } },
          },
        ),
        production: fields.array(
          machineRow({
            key: fields.text({
              label: 'Kode baris (jangan diubah: stamping, forming, welding, tapping, handlebar, sorting)',
              validation: { isRequired: true, length: { max: 20 } },
            }),
          }),
          {
            label: 'Mesin produksi',
            itemLabel: (props) => `${props.fields.name.fields.id.value} · ${props.fields.count.value ?? ''}`,
            validation: { length: { min: 1 } },
          },
        ),
        welding: fields.array(machineRow(), {
          label: 'Rincian mesin las (totalnya harus sama dengan baris "welding")',
          itemLabel: (props) => `${props.fields.name.fields.id.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        workshop: fields.array(machineRow(), {
          label: 'Workshop dies',
          itemLabel: (props) => `${props.fields.name.fields.id.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        support: fields.array(machineRow(), {
          label: 'Pendukung',
          itemLabel: (props) => `${props.fields.name.fields.id.value} · ${props.fields.count.value ?? ''}`,
          validation: { length: { min: 1 } },
        }),
        measuring: fields.array(fields.object({ name: t('Alat ukur', { max: 80 }) }), {
          label: 'Alat ukur',
          itemLabel: (props) => props.fields.name.fields.id.value || 'Alat ukur',
          validation: { length: { min: 1 } },
        }),
      },
    }),
  },

  collections: {
    facilityPages: collection({
      label: 'Halaman fasilitas',
      path: 'src/content/facility-pages/*',
      slugField: 'ref',
      format: { data: 'yaml' },
      columns: ['order'],
      schema: {
        ref: ref(),
        order: fields.integer({ label: 'Urutan di menu', validation: { isRequired: true } }),
        ...pageHead(),
        summary: t('Ringkasan (di halaman Ringkasan fasilitas)', { max: 140 }),
        buildings: fields.array(
          fields.object({
            n: fields.integer({ label: 'Nomor gedung', validation: { isRequired: true, min: 1 } }),
            uses: tOptional('Kegunaan (kosongkan kalau belum pasti)', { max: 120 }),
          }),
          {
            label: 'Gedung di denah (khusus Plant & support)',
            itemLabel: (props) => `Gedung ${props.fields.n.value ?? ''}`,
          },
        ),
        sections: fields.array(
          fields.object({
            key: fields.text({
              label: 'Kode bagian (huruf kecil, dipakai di alamat #…; jangan diubah setelah tayang)',
              validation: { isRequired: true, length: { max: 24 } },
            }),
            title: t('Judul bagian', { max: 48 }),
            body: t('Isi', { multiline: true, max: 280 }),
            facts: fields.array(
              fields.object({ label: t('Label', { max: 24 }), value: t('Isi', { max: 80 }) }),
              {
                label: 'Data singkat (maks. 4)',
                itemLabel: (props) => props.fields.label.fields.id.value || 'Data',
                validation: { length: { max: 4 } },
              },
            ),
            photos: fields.array(
              fields.object({
                photo: imageField('Foto', 'facilities'),
                alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
              }),
              {
                label: 'Foto (maks. 4, yang pertama tampil besar)',
                itemLabel: (props) => props.fields.alt.fields.id.value || 'Foto',
                validation: { length: { max: 4 } },
              },
            ),
          }),
          {
            label: 'Bagian halaman',
            itemLabel: (props) => props.fields.title.fields.id.value || 'Bagian',
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),

    productCategories: collection({
      label: 'Kategori produk',
      path: 'src/content/product-categories/*',
      slugField: 'ref',
      format: { data: 'yaml' },
      columns: ['order'],
      schema: {
        ref: ref(),
        order: fields.integer({ label: 'Urutan', validation: { isRequired: true } }),
        name: t('Nama kategori', { max: 32 }),
        intro: t('Pengantar', { multiline: true, max: 160 }),
        processes: fields.multiselect({
          label: 'Dibuat di (tautan ke halaman fasilitas)',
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
      label: 'Part (galeri produk)',
      path: 'src/content/parts/*',
      slugField: 'ref',
      format: { data: 'yaml' },
      columns: ['category', 'order'],
      schema: {
        ref: ref(),
        order: fields.integer({ label: 'Urutan di kategorinya', validation: { isRequired: true } }),
        category: fields.relationship({ label: 'Kategori', collection: 'productCategories', validation: { isRequired: true } }),
        name: t('Nama part', { max: 40 }),
        material: fields.text({ label: 'Material (opsional, mis. SPHC)', validation: { length: { max: 24 } } }),
        thickness: fields.number({ label: 'Tebal atau diameter kawat, mm (opsional)', step: 0.1, validation: { min: 0.1 } }),
        wire: fields.checkbox({ label: 'Part kawat (angka di atas adalah diameter, ditulis Ø)' }),
        example: fields.checkbox({
          label: 'Spesifikasi masih contoh',
          description: 'Ditandai "contoh" di situs. Matikan setelah material dan tebal sudah sesuai part di foto.',
          defaultValue: true,
        }),
        photo: imageField('Foto part (PNG tanpa latar tampil paling rapi)', 'products'),
        alt: t('Deskripsi foto untuk pembaca layar', { max: 120 }),
      },
    }),
  },
});
