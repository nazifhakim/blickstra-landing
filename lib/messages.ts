/**
 * All visible copy for blickstra.com, English and Bahasa Malaysia.
 *
 * To swap in reviewed Bahasa: edit the `bm` object only. `bm` is typed as
 * `Messages` (the shape of `en`), so a missing or extra key is a build error.
 * No component holds its own text.
 *
 * STATUS: `bm` is a DRAFT. Strings carried over from the old page keep their
 * old wording; strings for new sections were written fresh and need review.
 */

const en = {
  meta: {
    title: 'Blickstra — Strategic Tender Intelligence for Malaysian Contractors',
    description:
      'Blickstra scans 40+ Malaysian government portals twice a day, checks each notice against your CIDB and MOF registration, and shows which tenders you can bid on.',
  },

  nav: {
    links: [
      { href: '#how', label: 'How it works' },
      { href: '#features', label: 'Features' },
      { href: '#portals', label: 'Portals' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#faq', label: 'FAQ' },
    ],
    login: 'Log in',
    cta: 'Get started free',
    menu: 'Menu',
    langLabel: 'Language',
  },

  hero: {
    eyebrow: 'Scans 40+ portals · 8:30 AM and 2:30 PM KL',
    h1a: 'Strategic tender intelligence',
    h1b: 'for Malaysian contractors',
    sub: 'Blickstra scans government portals twice a day, checks every notice against your CIDB and MOF registration, and shows you which tenders you can actually bid on.',
    cta: 'Get started free',
    ctaSecondary: 'See how it works',
    trust: ['Free plan, no credit card', 'Sign up in 3 steps', 'CIDB codes filled in for you'],
  },

  pane: {
    url: 'app.blickstra.com/tenders',
    title: 'My Tenders',
    sample: 'Sample data',
    filters: { all: 'All', qualified: 'Qualified', worth: 'Worth a look', not: 'Not qualified' },
    closes: 'Closes',
    labels: { qualified: 'Qualified', worth: 'Worth a look', not: 'Not qualified' },
    detailTitle: 'Can you bid?',
    detailRows: [
      { k: 'CIDB grade', v: 'Needs G5 or above · you hold G7', ok: true },
      { k: 'Specialisation', v: 'Needs E04 · you hold E04', ok: true },
      { k: 'MOF code', v: 'Not stated in the notice', ok: null },
      { k: 'Location', v: 'Open to all states', ok: true },
    ],
    detailNote: 'Read from the notice. No guessing.',
    rows: [
      {
        label: 'qualified',
        title: 'Supply and delivery of 33kV switchgear panels',
        issuer: 'Tenaga Nasional Berhad',
        closes: '18 Dec',
        reason: 'CIDB G5 · E04 required — you hold both',
      },
      {
        label: 'worth',
        title: 'Upgrading of electrical and air-conditioning works',
        issuer: 'JKR Malaysia',
        closes: '22 Dec',
        reason: 'Lists E04, E11 without "and" or "or" — you hold E04',
      },
      {
        label: 'worth',
        title: 'Supply of 100kVA distribution transformer',
        issuer: 'KTM Berhad',
        closes: '9 Dec',
        reason: 'No requirement stated in the notice',
      },
      {
        label: 'qualified',
        title: 'Maintenance of UPS and battery systems',
        issuer: 'Ministry of Health',
        closes: '30 Dec',
        reason: 'CIDB G3 · E04 required — you hold both',
      },
      {
        label: 'not',
        title: 'Proposed construction of administration building',
        issuer: 'Public university',
        closes: '15 Dec',
        reason: 'Requires CIDB B04 — not in your profile',
      },
    ],
  },

  proof: [
    { value: '40+', label: 'Government portals' },
    { value: '2×', label: 'Scans every day' },
    { value: '2,500+', label: 'Open tenders tracked' },
    { value: 'RM0', label: 'To start' },
  ],

  compare: {
    label: 'Why Blickstra',
    heading: 'Stop reading notices just to find out you don’t qualify.',
    sub: 'Most of a contractor’s tender time goes on tenders that were never a fit. Blickstra moves that check to the front.',
    withoutTitle: 'Checking portals by hand',
    withTitle: 'With Blickstra',
    without: [
      'Open dozens of portals, one by one, every day',
      'See the same tender posted on three different sites',
      'Open the PDF to find the CIDB grade, then learn you don’t qualify',
      'Keep closing dates in a spreadsheet',
      'Miss the one that mattered',
    ],
    with: [
      'One list across every portal, new tenders first',
      'Duplicates collapsed into a single entry',
      'Qualified, Worth a look or Not qualified before you open anything',
      'Closing dates and saved tenders in one place',
      'A morning email, or a Telegram alert on Professional',
    ],
  },

  how: {
    label: 'How it works',
    heading: 'From sign-up to your first matches in minutes.',
    steps: [
      {
        n: '01',
        title: 'Find your company',
        body: 'Search the CIDB register by name. Your grade and specialisation codes are filled in from the public register. Nothing to type.',
        note: 'Source: CIDB public register',
      },
      {
        n: '02',
        title: 'Choose what you bid for',
        body: 'Pick your trades and add keywords such as transformer, UPS or switchgear. Matching works on whole words, in Malay and English.',
        note: 'Title and description are both searched',
      },
      {
        n: '03',
        title: 'Get matched tenders',
        body: 'Related tenders arrive with an eligibility label and the reason. Free: one email each morning. Professional: an AI fit score and Telegram alerts.',
        note: 'New tenders after every scan',
      },
    ],
  },

  features: {
    label: 'Features',
    heading: 'Built around one question: can we bid on this?',
    items: [
      {
        tag: 'All plans',
        title: 'Eligibility check',
        body: 'Each notice is read for CIDB grade and codes, MOF codes, Bumiputera status and state. You get Qualified, Worth a look or Not qualified, with the reason in one line.',
        wide: true,
      },
      {
        tag: 'All plans',
        title: 'One tender, one entry',
        body: 'The same tender posted on MyProcurement, a ministry site and a state portal shows up once.',
      },
      {
        tag: 'All plans',
        title: 'Malay and English keywords',
        body: 'Keyword groups cover both languages. A search for Pump also finds pam air and rumah pam.',
      },
      {
        tag: 'Free',
        title: 'Morning email digest',
        body: 'One email after the 8:30 AM scan with every new related tender. No monthly cap.',
      },
      {
        tag: 'Professional',
        title: 'AI fit score and Telegram alerts',
        body: 'A 0–100 score with a one-line reason, and a Telegram message the moment a tender passes your threshold.',
        wide: true,
      },
      {
        tag: 'Professional',
        title: 'Tender results and market insights',
        body: 'See who won similar contracts and for how much, by agency, state and CIDB grade.',
      },
    ],
  },

  portals: {
    label: 'Coverage',
    heading: '40+ government portals. One list.',
    sub: 'We watch these so you don’t have to open them.',
    groups: [
      {
        title: 'Federal and state',
        items: ['MyProcurement (MOF)', 'ePerolehan', 'JKR Malaysia', 'Ministry of Health', 'LHDN', 'DBKL', 'MAIWP', 'MARA', 'FAMA', 'CAAM'],
      },
      {
        title: 'Utilities and GLCs',
        items: ['Tenaga Nasional', 'Telekom Malaysia', 'Prasarana', 'Malaysia Airports', 'KTM Berhad', 'KWSP / EPF', 'PERKESO', 'PTPTN', 'HRD Corp', 'SIRIM', 'Air Selangor', 'UDA Holdings'],
      },
      {
        title: 'Universities',
        items: ['Universiti Malaya', 'UKM', 'UPM', 'USM', 'UTM', 'UTeM', 'UiTM', 'UUM', 'UNIMAS', 'IIUM', 'UMPSA', 'UniKL'],
      },
      {
        title: 'Agencies and others',
        items: ['TenderDirect BLIS', 'Suruhanjaya Tenaga', 'Securities Commission', 'Agensi Nuklear Malaysia', 'IJN', 'Lembaga Getah Malaysia', 'MSM Sugar', 'Kapar Energy'],
      },
    ],
    more: 'New portals are added regularly.',
  },

  pricing: {
    label: 'Pricing',
    heading: 'Start free. Upgrade when it pays for itself.',
    sub: 'Prices are per month in MYR. No long-term contract.',
    popular: 'Most popular',
    soon: 'Soon',
    plans: [
      {
        name: 'Scout',
        price: 'RM0',
        per: 'forever',
        blurb: 'Find and check tenders without paying.',
        features: [
          'All portals',
          'Daily email digest, no monthly cap',
          'Qualified / Worth a look / Not qualified labels',
          'Reason shown for every label',
          'Save tenders and track closing dates',
        ],
        cta: 'Get started free',
        href: 'signup',
      },
      {
        name: 'Professional',
        price: 'RM149',
        per: 'per month',
        blurb: 'For teams that bid every week.',
        features: [
          'Everything in Scout',
          'AI fit score (0–100) with a reason',
          'Telegram and email alert per tender',
          'Tender results: who won, and for how much',
          'Market insights by agency, state and grade',
          'Describe what you do and don’t do to sharpen scores',
        ],
        cta: 'Get Professional',
        href: 'contact',
        highlight: true,
      },
      {
        name: 'Enterprise',
        price: 'RM399',
        per: 'per month',
        blurb: 'For larger firms and several bidders.',
        features: [
          'Everything in Professional',
          'Custom portal requests',
          'Priority support',
          'Up to 5 users|soon',
          'API access|soon',
        ],
        cta: 'Talk to us',
        href: 'contact',
      },
    ],
    note: 'Professional and Enterprise are set up by our team for now. Message us and we will upgrade your account.',
  },

  faq: {
    label: 'FAQ',
    heading: 'Questions, answered.',
    items: [
      {
        q: 'How many portals does Blickstra cover?',
        a: 'More than 40, including MyProcurement, ePerolehan, JKR, the Ministry of Health, TNB, Telekom Malaysia, Prasarana, KTM, Malaysia Airports and most public universities. New portals are added regularly.',
      },
      {
        q: 'How does the eligibility label work?',
        a: 'We read the tender notice for the CIDB grade and specialisation codes, MOF codes, Bumiputera status and state it asks for, then compare that with your profile. If the notice is unclear we say Worth a look and tell you why, instead of guessing.',
      },
      {
        q: 'Does the free plan use AI?',
        a: 'No. Matching and eligibility labels are rules applied to the notice text. The AI fit score and the AI-drafted profile are part of Professional.',
      },
      {
        q: 'How often are portals scanned?',
        a: 'Twice a day, at 8:30 AM and 2:30 PM Kuala Lumpur time. New tenders appear after each scan. Free plans get one email digest each morning; Professional alerts follow the scan.',
      },
      {
        q: 'Where does my CIDB information come from?',
        a: 'From the CIDB public contractor register. When you pick your company at sign-up, we fetch its grade and specialisation codes from there and show the date it was checked.',
      },
      {
        q: 'What if my company is not in the register?',
        a: 'You can skip that step, enter your company name, and add details later in Company Profile. Matching by keyword still works; eligibility checks need your CIDB or MOF details.',
      },
      {
        q: 'Is my company data private?',
        a: 'Each company’s profile and documents are visible only to that company. You can delete your account from Settings; it is deactivated at once and permanently removed after 30 days.',
      },
      {
        q: 'Can I change or cancel my plan?',
        a: 'Yes. Plans are monthly with no long-term contract. Tell us and we change it.',
      },
    ],
  },

  contact: {
    label: 'Contact',
    heading: 'Talk to us.',
    sub: 'Questions, an upgrade to Professional, or a portal we should cover. We read every message.',
    name: 'Your name',
    company: 'Company',
    email: 'Email',
    message: 'Message',
    optional: 'optional',
    send: 'Send message',
    sending: 'Sending…',
    okTitle: 'Message sent.',
    okBody: 'Thank you. We will reply by email.',
    errTitle: 'Could not send.',
    errBody: 'Please try again in a moment.',
    errField: 'Please check this field.',
    aside: [
      { k: 'Serving', v: 'Malaysian contractors' },
      { k: 'Reply by', v: 'Email' },
    ],
  },

  cta: {
    heading: 'See which tenders you can bid on today.',
    sub: 'Free plan. No credit card. Your CIDB codes are filled in from the public register.',
    primary: 'Get started free',
    secondary: 'Log in',
  },

  footer: {
    tagline: 'Strategic Tender Intelligence for Malaysian Contractors',
    product: 'Product',
    account: 'Account',
    productLinks: [
      { href: '#how', label: 'How it works' },
      { href: '#features', label: 'Features' },
      { href: '#portals', label: 'Portals' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#faq', label: 'FAQ' },
    ],
    accountLinks: [
      { href: 'login', label: 'Log in' },
      { href: 'signup', label: 'Sign up free' },
      { href: '#contact', label: 'Contact' },
    ],
    copyright: '© 2026 Blickstra · Malaysia',
    source: 'Company data from the CIDB public register.',
  },
}

export type Messages = typeof en

/* ---------------------------------------------------------------- */
/* Bahasa Malaysia — DRAFT, pending review                          */
/* ---------------------------------------------------------------- */

const bm: Messages = {
  meta: {
    title: 'Blickstra — Risikan Tender Strategik untuk Kontraktor Malaysia',
    description:
      'Blickstra mengimbas lebih 40 portal kerajaan Malaysia dua kali sehari, menyemak setiap notis dengan pendaftaran CIDB dan MOF anda, dan menunjukkan tender yang boleh anda sebut harga.',
  },

  nav: {
    links: [
      { href: '#how', label: 'Cara kerja' },
      { href: '#features', label: 'Ciri-ciri' },
      { href: '#portals', label: 'Portal' },
      { href: '#pricing', label: 'Harga' },
      { href: '#faq', label: 'Soalan' },
    ],
    login: 'Log masuk',
    cta: 'Mula percuma',
    menu: 'Menu',
    langLabel: 'Bahasa',
  },

  hero: {
    eyebrow: 'Imbas 40+ portal · 8:30 pagi dan 2:30 petang waktu KL',
    h1a: 'Risikan tender strategik',
    h1b: 'untuk kontraktor Malaysia',
    sub: 'Blickstra mengimbas portal kerajaan dua kali sehari, menyemak setiap notis dengan pendaftaran CIDB dan MOF anda, dan menunjukkan tender yang benar-benar boleh anda sertai.',
    cta: 'Mula percuma',
    ctaSecondary: 'Lihat cara kerjanya',
    trust: ['Pelan percuma, tiada kad kredit', 'Daftar dalam 3 langkah', 'Kod CIDB diisi untuk anda'],
  },

  pane: {
    url: 'app.blickstra.com/tenders',
    title: 'Tender Saya',
    sample: 'Data contoh',
    filters: { all: 'Semua', qualified: 'Layak', worth: 'Patut dilihat', not: 'Tidak layak' },
    closes: 'Tutup',
    labels: { qualified: 'Layak', worth: 'Patut dilihat', not: 'Tidak layak' },
    detailTitle: 'Boleh sebut harga?',
    detailRows: [
      { k: 'Gred CIDB', v: 'Perlu G5 ke atas · anda G7', ok: true },
      { k: 'Pengkhususan', v: 'Perlu E04 · anda ada E04', ok: true },
      { k: 'Kod MOF', v: 'Tidak dinyatakan dalam notis', ok: null },
      { k: 'Lokasi', v: 'Terbuka kepada semua negeri', ok: true },
    ],
    detailNote: 'Dibaca daripada notis. Bukan andaian.',
    rows: [
      {
        label: 'qualified',
        title: 'Bekalan dan penghantaran panel suis 33kV',
        issuer: 'Tenaga Nasional Berhad',
        closes: '18 Dis',
        reason: 'Perlu CIDB G5 · E04 — anda ada kedua-duanya',
      },
      {
        label: 'worth',
        title: 'Kerja menaik taraf elektrik dan penyaman udara',
        issuer: 'JKR Malaysia',
        closes: '22 Dis',
        reason: 'Senarai E04, E11 tanpa "dan" atau "atau" — anda ada E04',
      },
      {
        label: 'worth',
        title: 'Bekalan transformer agihan 100kVA',
        issuer: 'KTM Berhad',
        closes: '9 Dis',
        reason: 'Tiada syarat dinyatakan dalam notis',
      },
      {
        label: 'qualified',
        title: 'Penyelenggaraan sistem UPS dan bateri',
        issuer: 'Kementerian Kesihatan',
        closes: '30 Dis',
        reason: 'Perlu CIDB G3 · E04 — anda ada kedua-duanya',
      },
      {
        label: 'not',
        title: 'Cadangan pembinaan bangunan pentadbiran',
        issuer: 'Universiti awam',
        closes: '15 Dis',
        reason: 'Perlu CIDB B04 — tiada dalam profil anda',
      },
    ],
  },

  proof: [
    { value: '40+', label: 'Portal kerajaan' },
    { value: '2×', label: 'Imbasan setiap hari' },
    { value: '2,500+', label: 'Tender terbuka dijejak' },
    { value: 'RM0', label: 'Untuk bermula' },
  ],

  compare: {
    label: 'Mengapa Blickstra',
    heading: 'Berhenti membaca notis hanya untuk mendapati anda tidak layak.',
    sub: 'Kebanyakan masa kontraktor dihabiskan pada tender yang memang tidak sesuai. Blickstra membawa semakan itu ke hadapan.',
    withoutTitle: 'Semak portal secara manual',
    withTitle: 'Dengan Blickstra',
    without: [
      'Buka berpuluh portal satu demi satu, setiap hari',
      'Nampak tender yang sama disiarkan di tiga laman',
      'Buka PDF untuk cari gred CIDB, baru tahu anda tidak layak',
      'Simpan tarikh tutup dalam spreadsheet',
      'Terlepas tender yang penting',
    ],
    with: [
      'Satu senarai merentasi semua portal, tender baharu dahulu',
      'Tender berulang disatukan menjadi satu entri',
      'Layak, Patut dilihat atau Tidak layak sebelum anda buka apa-apa',
      'Tarikh tutup dan tender tersimpan di satu tempat',
      'E-mel pagi, atau amaran Telegram untuk Profesional',
    ],
  },

  how: {
    label: 'Cara kerja',
    heading: 'Dari pendaftaran ke padanan pertama dalam beberapa minit.',
    steps: [
      {
        n: '01',
        title: 'Cari syarikat anda',
        body: 'Cari nama dalam daftar CIDB. Gred dan kod pengkhususan diisi daripada daftar awam. Tiada apa perlu ditaip.',
        note: 'Sumber: daftar awam CIDB',
      },
      {
        n: '02',
        title: 'Pilih apa yang anda sebut harga',
        body: 'Pilih bidang dan tambah kata kunci seperti transformer, UPS atau switchgear. Padanan dibuat pada perkataan penuh, dalam Bahasa Melayu dan Inggeris.',
        note: 'Tajuk dan keterangan kedua-duanya dicari',
      },
      {
        n: '03',
        title: 'Terima tender yang sepadan',
        body: 'Tender berkaitan tiba bersama label kelayakan dan sebabnya. Percuma: satu e-mel setiap pagi. Profesional: skor padanan AI dan amaran Telegram.',
        note: 'Tender baharu selepas setiap imbasan',
      },
    ],
  },

  features: {
    label: 'Ciri-ciri',
    heading: 'Dibina untuk satu soalan: bolehkah kita sebut harga?',
    items: [
      {
        tag: 'Semua pelan',
        title: 'Semakan kelayakan',
        body: 'Setiap notis dibaca untuk gred dan kod CIDB, kod MOF, status Bumiputera dan negeri. Anda terima Layak, Patut dilihat atau Tidak layak, dengan sebab dalam satu baris.',
        wide: true,
      },
      {
        tag: 'Semua pelan',
        title: 'Satu tender, satu entri',
        body: 'Tender yang sama di MyProcurement, laman kementerian dan portal negeri muncul sekali sahaja.',
      },
      {
        tag: 'Semua pelan',
        title: 'Kata kunci Melayu dan Inggeris',
        body: 'Kumpulan kata kunci meliputi kedua-dua bahasa. Carian Pump turut menjumpai pam air dan rumah pam.',
      },
      {
        tag: 'Percuma',
        title: 'Ringkasan e-mel pagi',
        body: 'Satu e-mel selepas imbasan 8:30 pagi dengan semua tender berkaitan yang baharu. Tiada had bulanan.',
      },
      {
        tag: 'Profesional',
        title: 'Skor padanan AI dan amaran Telegram',
        body: 'Skor 0–100 dengan sebab satu baris, dan mesej Telegram sebaik sahaja tender melepasi had anda.',
        wide: true,
      },
      {
        tag: 'Profesional',
        title: 'Keputusan tender dan analisis pasaran',
        body: 'Lihat siapa menang kontrak serupa dan berapa nilainya, mengikut agensi, negeri dan gred CIDB.',
      },
    ],
  },

  portals: {
    label: 'Liputan',
    heading: '40+ portal kerajaan. Satu senarai.',
    sub: 'Kami memantaunya supaya anda tidak perlu membukanya.',
    groups: [
      {
        title: 'Persekutuan dan negeri',
        items: ['MyProcurement (MOF)', 'ePerolehan', 'JKR Malaysia', 'Kementerian Kesihatan', 'LHDN', 'DBKL', 'MAIWP', 'MARA', 'FAMA', 'CAAM'],
      },
      {
        title: 'Utiliti dan GLC',
        items: ['Tenaga Nasional', 'Telekom Malaysia', 'Prasarana', 'Malaysia Airports', 'KTM Berhad', 'KWSP / EPF', 'PERKESO', 'PTPTN', 'HRD Corp', 'SIRIM', 'Air Selangor', 'UDA Holdings'],
      },
      {
        title: 'Universiti',
        items: ['Universiti Malaya', 'UKM', 'UPM', 'USM', 'UTM', 'UTeM', 'UiTM', 'UUM', 'UNIMAS', 'UIAM', 'UMPSA', 'UniKL'],
      },
      {
        title: 'Agensi dan lain-lain',
        items: ['TenderDirect BLIS', 'Suruhanjaya Tenaga', 'Suruhanjaya Sekuriti', 'Agensi Nuklear Malaysia', 'IJN', 'Lembaga Getah Malaysia', 'MSM Sugar', 'Kapar Energy'],
      },
    ],
    more: 'Portal baharu ditambah secara berkala.',
  },

  pricing: {
    label: 'Harga',
    heading: 'Mula percuma. Naik taraf bila ia berbaloi.',
    sub: 'Harga sebulan dalam MYR. Tiada kontrak jangka panjang.',
    popular: 'Paling popular',
    soon: 'Akan datang',
    plans: [
      {
        name: 'Scout',
        price: 'RM0',
        per: 'selamanya',
        blurb: 'Cari dan semak tender tanpa bayaran.',
        features: [
          'Semua portal',
          'Ringkasan e-mel harian, tiada had bulanan',
          'Label Layak / Patut dilihat / Tidak layak',
          'Sebab dipaparkan untuk setiap label',
          'Simpan tender dan jejak tarikh tutup',
        ],
        cta: 'Mula percuma',
        href: 'signup',
      },
      {
        name: 'Profesional',
        price: 'RM149',
        per: 'sebulan',
        blurb: 'Untuk pasukan yang sebut harga setiap minggu.',
        features: [
          'Semua dalam Scout',
          'Skor padanan AI (0–100) dengan sebab',
          'Amaran Telegram dan e-mel bagi setiap tender',
          'Keputusan tender: siapa menang, dan berapa nilainya',
          'Analisis pasaran mengikut agensi, negeri dan gred',
          'Huraikan apa yang anda buat dan tidak buat untuk skor lebih tepat',
        ],
        cta: 'Dapatkan Profesional',
        href: 'contact',
        highlight: true,
      },
      {
        name: 'Perusahaan',
        price: 'RM399',
        per: 'sebulan',
        blurb: 'Untuk firma lebih besar dan beberapa pengguna.',
        features: [
          'Semua dalam Profesional',
          'Permintaan portal khas',
          'Sokongan keutamaan',
          'Sehingga 5 pengguna|soon',
          'Akses API|soon',
        ],
        cta: 'Hubungi kami',
        href: 'contact',
      },
    ],
    note: 'Buat masa ini Profesional dan Perusahaan disediakan oleh pasukan kami. Hantar mesej dan kami akan naik taraf akaun anda.',
  },

  faq: {
    label: 'Soalan Lazim',
    heading: 'Soalan anda, dijawab.',
    items: [
      {
        q: 'Berapa banyak portal yang Blickstra liputi?',
        a: 'Lebih 40, termasuk MyProcurement, ePerolehan, JKR, Kementerian Kesihatan, TNB, Telekom Malaysia, Prasarana, KTM, Malaysia Airports dan kebanyakan universiti awam. Portal baharu ditambah secara berkala.',
      },
      {
        q: 'Bagaimana label kelayakan berfungsi?',
        a: 'Kami membaca notis tender untuk gred dan kod pengkhususan CIDB, kod MOF, status Bumiputera dan negeri yang diminta, kemudian membandingkannya dengan profil anda. Jika notis tidak jelas, kami tunjukkan Patut dilihat dan terangkan sebabnya, bukan menekan.',
      },
      {
        q: 'Adakah pelan percuma menggunakan AI?',
        a: 'Tidak. Padanan dan label kelayakan ialah peraturan yang dikenakan pada teks notis. Skor padanan AI dan draf profil oleh AI adalah sebahagian daripada Profesional.',
      },
      {
        q: 'Berapa kerap portal diimbas?',
        a: 'Dua kali sehari, pada 8:30 pagi dan 2:30 petang waktu Kuala Lumpur. Tender baharu muncul selepas setiap imbasan. Pelan percuma menerima satu e-mel ringkasan setiap pagi; amaran Profesional menyusul selepas imbasan.',
      },
      {
        q: 'Dari mana maklumat CIDB saya datang?',
        a: 'Daripada daftar kontraktor awam CIDB. Apabila anda memilih syarikat semasa mendaftar, kami ambil gred dan kod pengkhususannya dari sana dan tunjukkan tarikh ia disemak.',
      },
      {
        q: 'Bagaimana jika syarikat saya tiada dalam daftar?',
        a: 'Anda boleh langkau langkah itu, masukkan nama syarikat, dan tambah butiran kemudian dalam Profil Syarikat. Padanan kata kunci tetap berfungsi; semakan kelayakan memerlukan butiran CIDB atau MOF anda.',
      },
      {
        q: 'Adakah data syarikat saya peribadi?',
        a: 'Profil dan dokumen setiap syarikat hanya kelihatan kepada syarikat itu. Anda boleh padam akaun dari Tetapan; ia dinyahaktifkan serta-merta dan dipadam kekal selepas 30 hari.',
      },
      {
        q: 'Boleh saya tukar atau batal pelan?',
        a: 'Boleh. Pelan adalah bulanan tanpa kontrak jangka panjang. Beritahu kami dan kami tukarkan.',
      },
    ],
  },

  contact: {
    label: 'Hubungi',
    heading: 'Hubungi kami.',
    sub: 'Soalan, naik taraf ke Profesional, atau portal yang patut kami liputi. Kami baca setiap mesej.',
    name: 'Nama anda',
    company: 'Syarikat',
    email: 'E-mel',
    message: 'Mesej',
    optional: 'pilihan',
    send: 'Hantar mesej',
    sending: 'Menghantar…',
    okTitle: 'Mesej dihantar.',
    okBody: 'Terima kasih. Kami akan membalas melalui e-mel.',
    errTitle: 'Tidak dapat dihantar.',
    errBody: 'Sila cuba lagi sebentar lagi.',
    errField: 'Sila semak ruangan ini.',
    aside: [
      { k: 'Untuk', v: 'Kontraktor Malaysia' },
      { k: 'Balasan melalui', v: 'E-mel' },
    ],
  },

  cta: {
    heading: 'Lihat tender yang boleh anda sebut harga hari ini.',
    sub: 'Pelan percuma. Tiada kad kredit. Kod CIDB anda diisi daripada daftar awam.',
    primary: 'Mula percuma',
    secondary: 'Log masuk',
  },

  footer: {
    tagline: 'Risikan Tender Strategik untuk Kontraktor Malaysia',
    product: 'Produk',
    account: 'Akaun',
    productLinks: [
      { href: '#how', label: 'Cara kerja' },
      { href: '#features', label: 'Ciri-ciri' },
      { href: '#portals', label: 'Portal' },
      { href: '#pricing', label: 'Harga' },
      { href: '#faq', label: 'Soalan' },
    ],
    accountLinks: [
      { href: 'login', label: 'Log masuk' },
      { href: 'signup', label: 'Daftar percuma' },
      { href: '#contact', label: 'Hubungi' },
    ],
    copyright: '© 2026 Blickstra · Malaysia',
    source: 'Data syarikat daripada daftar awam CIDB.',
  },
}

export const messages = { en, bm }
export type Lang = keyof typeof messages
