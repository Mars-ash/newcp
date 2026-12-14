export const locales = ['id', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'id';

/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const langTag: Record<Lang, string> = { id: 'id-ID', en: 'en-US' };

export type Localized = { id: string; en: string };

/** Pick the current language from a bilingual content field. */
export function l(value: Localized, lang: Lang): string {
  return value[lang];
}

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** getStaticPaths for pages under src/pages/[lang]/. */
export function langPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

/** The same page in another language: swaps the first path segment. */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join('/') || `/${to}/`;
}

/** Interface strings that are not staff-editable content. */
export const ui = {
  id: {
    skipToContent: 'Langsung ke konten',
    nav: {
      rfq: 'Minta Penawaran',
      toTop: 'Kembali ke atas',
      call: 'Telepon',
      main: 'Menu utama',
      menu: 'Menu',
      close: 'Tutup menu',
      home: 'Beranda',
      company: 'Perusahaan',
      facilities: 'Fasilitas',
      products: 'Produk',
      contact: 'Kontak',
      overview: 'Ringkasan fasilitas',
      allProducts: 'Semua produk',
    },
    breadcrumb: 'Lokasi halaman',
    onThisPage: 'Isi halaman',
    langSwitch: { label: 'Bahasa', other: 'English' },
    hero: { flowLink: 'Lihat alur produksi' },
    scene: {
      skip: 'Lewati alur produksi',
      step: 'Tahap',
    },
    capabilities: { skip: 'Lewati kapabilitas', more: 'Lihat mesinnya' },
    quality: {
      skip: 'Lewati bagian kualitas',
      certificates: 'Sertifikat',
      since: 'Sejak',
      validUntil: 'Berlaku sampai',
    },
    part: {
      hint: 'Scroll untuk membaliknya; berhenti scroll, part ikut berhenti.',
      skip: 'Lewati part 3D',
    },
    pageNav: {
      label: 'Bagian halaman',
      progress: 'Posisi di halaman',
      sections: { flow: 'Alur produksi', capabilities: 'Kapabilitas', quality: 'Kualitas', customers: 'Pelanggan', contact: 'Kontak' },
    },
    contact: {
      phone: 'Telepon',
      email: 'Email',
      address: 'Alamat',
      hours: 'Jam kerja',
      map: 'Lihat di peta',
      rfqEmail: 'Kirim permintaan lewat email',
      rfqSubject: 'Permintaan penawaran',
      rfqBody: 'Nama part:\nMaterial dan tebal:\nPerkiraan jumlah per bulan atau per tahun:\nTarget waktu:\n\nGambar teknik atau foto sampel terlampir.\n',
      include: 'Sertakan dalam email:',
      fallback: 'Aplikasi email tidak terbuka? Kirim ke',
      copy: 'Salin',
      copied: 'Tersalin',
      copiedLong: 'Alamat email sudah disalin',
    },
    footer: { rights: 'Hak cipta dilindungi.', certificates: 'Sertifikasi' },
    pages: {
      prev: 'Sebelumnya',
      next: 'Berikutnya',
      company: {
        profile: 'Profil perusahaan',
        motto: 'Motto',
        outline: 'Data perusahaan',
        name: 'Nama resmi',
        site: 'Lokasi',
        siteBody: 'Semua proses ada di satu lokasi seluas 1,4 hektare di Bantar Gebang, Bekasi, dengan empat gedung.',
        plantLink: 'Lihat tata letak gedung',
      },
      history: { timeline: 'Linimasa', years: 'tahun berdiri', firstIso: 'ISO 9001 pertama', validUntil: 'ISO 9001:2015 berlaku sampai' },
      quality: {
        policy: 'Kebijakan mutu',
        certificates: 'Sertifikat',
        issuer: 'Penerbit',
        number: 'Nomor',
        since: 'Pertama kali',
        validUntil: 'Berlaku sampai',
        scope: 'Ruang lingkup',
        measuringLink: 'Lihat alat ukur dan quality control',
      },
      facilities: {
        pages: 'Halaman fasilitas',
        machines: 'Ringkasan mesin',
        production: 'Produksi',
        workshop: 'Workshop dies',
        support: 'Pendukung',
        measuring: 'Alat ukur',
        machine: 'Mesin',
        count: 'Jumlah',
        total: 'Total',
        welding: 'Rincian mesin las',
        tonnage: 'Press per kapasitas',
        tonnageBody: '32 press dari 30 sampai 360 ton. Kelas terbanyak 200 ton dan 110 ton.',
        tons: 'ton',
        units: 'mesin',
        strip: 'Dari strip ke part',
        stripBody: 'Strip dari salah satu dies progressive BMI. Dari kiri ke kanan, part terbentuk sedikit demi sedikit dalam sembilan langkah, lalu terpotong di ujung.',
        station: 'Langkah',
        finished: 'Part jadi',
        layout: 'Tata letak',
        layoutBody: 'Empat gedung di lahan 1,4 hektare. Gedung 1 berisi stamping, spot welding, engineering dan workshop dies; Gedung 2 berisi gudang material, welding MIG dan TIG, serta gudang barang jadi.',
        building: 'Gedung',
        open: 'Buka halaman',
      },
      products: {
        categories: 'Kategori',
        browse: 'Semua part',
        filter: 'Tampilkan kategori',
        all: 'Semua',
        gallery: 'Galeri part',
        /** Around the inline 'contoh' tag: [before, after]. */
        exampleNote: [
          'Foto part buatan BMI. Material dan tebal bertanda',
          'adalah contoh, belum tentu spesifikasi part di foto. Minta spesifikasi sebenarnya lewat permintaan penawaran.',
        ],
        example: 'contoh',
        process: 'Dibuat di',
        view: 'Lihat kategori',
        enlarge: 'Perbesar foto',
        close: 'Tutup',
        prevPhoto: 'Foto sebelumnya',
        nextPhoto: 'Foto berikutnya',
        processDies: 'Dari pesanan sampai dies siap produksi',
        steps: ['Desain dari gambar atau sampel part', 'Machining: CNC, wire cut, milling, grinding', 'Tryout di mesin press', 'Perawatan dies selama produksi'],
        toolingLink: 'Lihat workshop tooling',
      },
    },
  },
  en: {
    skipToContent: 'Skip to content',
    nav: {
      rfq: 'Request a Quotation',
      toTop: 'Back to top',
      call: 'Call',
      main: 'Main menu',
      menu: 'Menu',
      close: 'Close menu',
      home: 'Home',
      company: 'Company',
      facilities: 'Facilities',
      products: 'Products',
      contact: 'Contact',
      overview: 'Facilities overview',
      allProducts: 'All products',
    },
    breadcrumb: 'You are here',
    onThisPage: 'On this page',
    langSwitch: { label: 'Language', other: 'Bahasa Indonesia' },
    hero: { flowLink: 'See the production flow' },
    scene: {
      skip: 'Skip the production flow',
      step: 'Step',
    },
    capabilities: { skip: 'Skip the capabilities', more: 'See the machines' },
    quality: {
      skip: 'Skip the quality section',
      certificates: 'Certificates',
      since: 'Since',
      validUntil: 'Valid until',
    },
    part: {
      hint: 'Scroll to turn it over; stop scrolling and the part stops too.',
      skip: 'Skip the 3D part',
    },
    pageNav: {
      label: 'Page sections',
      progress: 'Position on the page',
      sections: { flow: 'Production flow', capabilities: 'Capabilities', quality: 'Quality', customers: 'Customers', contact: 'Contact' },
    },
    contact: {
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Business hours',
      map: 'View on the map',
      rfqEmail: 'Send a request by email',
      rfqSubject: 'Request for quotation',
      rfqBody: 'Part name:\nMaterial and thickness:\nExpected quantity per month or per year:\nTarget date:\n\nDrawing or sample photos attached.\n',
      include: 'Include in your email:',
      fallback: 'Email app did not open? Write to',
      copy: 'Copy',
      copied: 'Copied',
      copiedLong: 'Email address copied',
    },
    footer: { rights: 'All rights reserved.', certificates: 'Certification' },
    pages: {
      prev: 'Previous',
      next: 'Next',
      company: {
        profile: 'Company profile',
        motto: 'Motto',
        outline: 'Company outline',
        name: 'Legal name',
        site: 'Site',
        siteBody: 'Every process is on one 1.4 ha site in Bantar Gebang, Bekasi, with four buildings.',
        plantLink: 'See the building layout',
      },
      history: { timeline: 'Timeline', years: 'founded', firstIso: 'first ISO 9001', validUntil: 'ISO 9001:2015 valid until' },
      quality: {
        policy: 'Quality policy',
        certificates: 'Certificates',
        issuer: 'Issued by',
        number: 'Number',
        since: 'First certified',
        validUntil: 'Valid until',
        scope: 'Scope',
        measuringLink: 'See the measuring equipment and quality control',
      },
      facilities: {
        pages: 'Facilities pages',
        machines: 'Machine summary',
        production: 'Production',
        workshop: 'Die workshop',
        support: 'Support',
        measuring: 'Measuring equipment',
        machine: 'Machine',
        count: 'Count',
        total: 'Total',
        welding: 'Welding machines',
        tonnage: 'Presses by capacity',
        tonnageBody: '32 presses from 30 to 360 tonnes. The largest classes are 200 t and 110 t.',
        tons: 't',
        units: 'machines',
        strip: 'From strip to part',
        stripBody: "A strip from one of BMI's progressive dies. Left to right, the part takes shape a little at a time over nine steps, then is cut off at the end.",
        station: 'Step',
        finished: 'Finished part',
        layout: 'Layout',
        layoutBody: 'Four buildings on 1.4 ha. Building 1 holds stamping, spot welding, engineering and the die workshop; Building 2 holds the material store, MIG and TIG welding, and the finished-goods store.',
        building: 'Building',
        open: 'Open the page',
      },
      products: {
        categories: 'Categories',
        browse: 'All parts',
        filter: 'Show category',
        all: 'All',
        gallery: 'Parts gallery',
        /** Around the inline 'example' tag: [before, after]. */
        exampleNote: [
          'Photos of parts made by BMI. Material and thickness marked',
          'are examples and may not be the spec of the part pictured. Ask for the actual spec in a quotation request.',
        ],
        example: 'example',
        process: 'Made on',
        view: 'See the category',
        enlarge: 'Enlarge photo',
        close: 'Close',
        prevPhoto: 'Previous photo',
        nextPhoto: 'Next photo',
        processDies: 'From order to a die ready for production',
        steps: ['Design from a drawing or sample part', 'Machining: CNC, wire cut, milling, grinding', 'Tryout on the press', 'Die maintenance through production'],
        toolingLink: 'See the tooling workshop',
      },
    },
  },
} as const satisfies Record<Lang, unknown>;
