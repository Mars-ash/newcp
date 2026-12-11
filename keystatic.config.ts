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
      Beranda: ['processFlow'],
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
      },
    }),

    processFlow: singleton({
      label: 'Alur produksi (adegan "Coil to Delivery")',
      path: 'src/content/singletons/process-flow',
      format: { data: 'yaml' },
      schema: {
        eyebrow: t('Label kecil', { max: 32 }),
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
