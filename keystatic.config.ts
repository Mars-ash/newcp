import { config, fields, singleton } from '@keystatic/core';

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
  },
});
