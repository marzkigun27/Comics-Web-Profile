export const LAB_CONFIG = {
  name: 'Computational Physics LAB (COMICS LAB)',
  shortName: 'COMICS LAB',
  affiliation: 'Teknik Fisika Telkom University',
  mentorshipNote: 'Dibimbing & Didampingi Peneliti BRIN (Bidang Kuantum & Komputasi)',
  email: 'ComicsLab@gmail.com',
  roomLocation: '[Ruang & Gedung Lab, Teknik Fisika Telkom University, Bandung]',
  githubUrl: 'https://github.com/ComicsLab222/',
  lmsUrl: 'https://lms.fiskomlab.com',
  iotUrl: 'https://iot.fiskomlab.com',
};

export interface NavSubItem {
  id: string;
  label: string;
  to: string;
  image: string;
  external?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  to: string;
  badge?: string;
  sectionLabel?: string;
  items?: NavSubItem[];
  cta?: { label: string; to: string };
}

export type WorkCategory = 'Quantum & Materials' | 'Infrastructure' | 'Web & DevOps';
export type WorkStatus = 'In Progress' | 'Active Infra' | 'Open Source' | 'Internal Platform';

export interface ActiveWork {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  tag?: string;
  category: WorkCategory;
  status: WorkStatus;
  year: string;
  headline: string;
  accentColor: string;
  textColor: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: { value: string; label: string }[];
  stack: string[];
  architecture: string;
  currentProgress: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface FocusPillar {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  tags: string[];
  thumb: string;
  image: string;
  imageAlt: string;
  tagline: string;
  description: string;
  deliverables: string[];
  toolsStack: string[];
  roadmap: { phase: string; window: string; milestone: string }[];
}

export interface LabNote {
  slug: string;
  category: string;
  title: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
  body: string[];
}

export type RoleBadge = 'Quantum Research' | 'SysAdmin' | 'WebDev' | 'Practicum TA';

export interface Advisor {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  focus: string;
  badges: string[];
  scholarUrl: string;
  orcidUrl: string;
  photo?: string;
}

export interface LabMember {
  id: string;
  name: string;
  roleTitle: string;
  pillar: string;
  badges: RoleBadge[];
  githubUrl: string;
  cohort: string;
  photo?: string;
}

export const LAB_IMAGES = {
  quantum:
    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1600&q=85',
  cluster:
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85',
  code:
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=85',
  signal:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
  math:
    'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&q=85',
  materials:
    'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=85',
  team:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85',
  terminal:
    'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1600&q=85',
  iot:
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85',
};

export const HERO_IMAGES = [
  LAB_IMAGES.quantum,
  LAB_IMAGES.cluster,
  LAB_IMAGES.signal,
  LAB_IMAGES.materials,
  LAB_IMAGES.code,
];

export const AFFILIATION_LOGOS = [
  {
    name: 'Telkom University',
    src: '/logos/affiliations/telkom-university.png',
    alt: 'Logo Telkom University',
  },
  {
    name: 'Teknik Fisika Telkom University',
    src: '/logos/affiliations/teknik-fisika.png',
    alt: 'Logo Teknik Fisika Telkom University',
  },
  {
    name: 'BRIN Research Center for Quantum Physics',
    src: '/logos/affiliations/brin-quantum.png',
    alt: 'Logo BRIN Research Center for Quantum Physics',
  },
];

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'research',
    label: 'Research',
    to: '/research',
    sectionLabel: 'Tiga Pilar COMICS LAB',
    cta: { label: 'Eksplorasi Fokus Riset', to: '/research' },
    items: [
      {
        id: 'quantum-materials',
        label: 'Quantum & Computational Materials',
        to: '/research/quantum-materials',
        image: LAB_IMAGES.quantum,
      },
      {
        id: 'compute-infrastructure',
        label: 'Compute Infrastructure & SysAdmin',
        to: '/research/compute-infrastructure',
        image: LAB_IMAGES.cluster,
      },
      {
        id: 'web-devops',
        label: 'Web Engineering & DevOps',
        to: '/research/web-devops',
        image: LAB_IMAGES.code,
      },
    ],
  },
  {
    id: 'works',
    label: 'Works',
    to: '/works',
    badge: '06',
  },
  {
    id: 'academics',
    label: 'Academics',
    to: '/academics',
    sectionLabel: 'Pengajaran & Talent Pipeline',
    cta: { label: 'Lihat Program Akademik', to: '/academics' },
    items: [
      {
        id: 'practicum',
        label: 'Praktikum Pengolahan Sinyal',
        to: '/academics',
        image: LAB_IMAGES.signal,
      },
      {
        id: 'study-group',
        label: 'Study Group & Pipeline Riset',
        to: '/academics#pipeline',
        image: LAB_IMAGES.team,
      },
      {
        id: 'lms-portal',
        label: 'Portal LMS Praktikum',
        to: LAB_CONFIG.lmsUrl,
        image: LAB_IMAGES.terminal,
        external: true,
      },
      {
        id: 'iot-portal',
        label: 'Portal IoT MQTT',
        to: LAB_CONFIG.iotUrl,
        image: LAB_IMAGES.iot,
        external: true,
      },
    ],
  },
  {
    id: 'lab-notes',
    label: 'Lab Notes',
    to: '/lab-notes',
  },
  {
    id: 'people',
    label: 'People',
    to: '/people',
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    slug: 'quantum-materials',
    code: '01 / The Science',
    title: 'Quantum & Computational Materials',
    subtitle: 'Simulasi Sistem Kuantum & Karakterisasi Material Komputasional',
    tags: [
      'Material Characterization',
      'Quantum Machine Learning',
      'Quantum Algorithms',
      'Quantum Simulation',
    ],
    thumb: LAB_IMAGES.quantum,
    image: LAB_IMAGES.quantum,
    imageAlt: 'Visualisasi simulasi kuantum dan pemodelan material komputasional',
    tagline:
      'Karakterisasi material komputasional, Quantum Machine Learning (QML), algoritma kuantum, serta simulasi sistem kuantum terbuka dan tertutup.',
    description:
      'Pilar sains kami berfokus pada pemodelan sistem fisika dan material modern secara komputasional. Di bawah pendampingan peneliti BRIN bidang Kuantum & Komputasi, mahasiswa S1 mengeksplorasi sirkuit kuantum variasional, optimasi algoritma kuantum, serta karakterisasi struktur dan sifat material secara reprodusibel.',
    deliverables: [
      'Karakterisasi Material Komputasional & Pemodelan Struktur',
      'Quantum Machine Learning (QML) & Variational Quantum Circuits',
      'Eksperimen Algoritma Kuantum & Optimasi Hibrida Klasik-Kuantum',
      'Simulasi Sistem Kuantum Terbuka dan Tertutup',
    ],
    toolsStack: ['Python', 'Qiskit', 'PennyLane', 'QuTiP', 'NumPy / SciPy', 'ASE & DFT Workflows'],
    roadmap: [
      {
        phase: 'Fase 1 (Bulan 1–4)',
        window: 'Q1–Q2',
        milestone:
          'Standardisasi notebook simulasi kuantum, benchmark VQC untuk QML, dan studi literatur terstruktur bersama pembimbing BRIN.',
      },
      {
        phase: 'Fase 2 (Bulan 5–8)',
        window: 'Q3',
        milestone:
          'Integrasi workflow karakterisasi material dan simulasi sistem kuantum terbuka ke klaster komputasi internal COMICS LAB.',
      },
      {
        phase: 'Fase 3 (Bulan 9–12)',
        window: 'Q4',
        milestone:
          'Rilis repositori eksperimen open-source dan penyusunan draf riset tugas akhir mahasiswa S1 bersama pembimbing BRIN & dosen pembina.',
      },
    ],
  },
  {
    slug: 'compute-infrastructure',
    code: '02 / The Engine',
    title: 'Compute Infrastructure & SysAdmin',
    subtitle: 'Klaster Komputasi Kampus, Orkestrasi Server & Administrasi Sistem',
    tags: ['Compute Clustering', 'Linux SysAdmin', 'Resource Scheduling', 'Monitoring'],
    thumb: LAB_IMAGES.cluster,
    image: LAB_IMAGES.cluster,
    imageAlt: 'Rak server klaster komputasi Linux self-hosted COMICS LAB',
    tagline:
      'Pengembangan klaster komputer mandiri, eksperimen High-Performance Computing (HPC), orkestrasi server Linux, dan pemantauan sumber daya.',
    description:
      'Riset komputasional membutuhkan mesin eksekusi yang andal. Pilar infrastruktur membangun dan mengelola klaster Linux self-hosted di lingkungan lab untuk menopang beban kerja simulasi numerik, penjadwalan job paralel, jaringan internal, serta observabilitas metrik CPU/RAM secara real-time.',
    deliverables: [
      'Arsitektur Multi-Node Linux Compute Cluster Self-Hosted',
      'Administrasi Sistem Linux, Keamanan SSH & Jaringan Internal',
      'Resource Scheduling & Antrean Eksekusi Simulasi Komputasi',
      'Telemetry & Monitoring Kesehatan Node Secara Real-Time',
    ],
    toolsStack: ['Ubuntu / Debian Server', 'Linux Networking', 'Docker Swarm / Slurm', 'Prometheus', 'Grafana', 'WireGuard'],
    roadmap: [
      {
        phase: 'Fase 1 (Bulan 1–4)',
        window: 'Q1–Q2',
        milestone:
          'Provisioning node pekerja Linux, konfigurasi jaringan klaster, dan hardening akses SSH berbasis key untuk anggota lab.',
      },
      {
        phase: 'Fase 2 (Bulan 5–8)',
        window: 'Q3',
        milestone:
          'Implementasi penjadwalan job komputasi dan dashboard monitoring Grafana untuk metrik beban simulasi QML & material.',
      },
      {
        phase: 'Fase 3 (Bulan 9–12)',
        window: 'Q4',
        milestone:
          'Ekspansi kapasitas node komputasi serta dokumentasi playbook SysAdmin standar untuk regenerasi asisten lab.',
      },
    ],
  },
  {
    slug: 'web-devops',
    code: '03 / The Platform',
    title: 'Web Engineering & DevOps',
    subtitle: 'Pengembangan Platform Web, Otomasi CI/CD & Layanan Internal Lab',
    tags: ['Full-Stack WebDev', 'Docker & CI/CD', 'Internal Services', 'Research Platforms'],
    thumb: LAB_IMAGES.code,
    image: LAB_IMAGES.code,
    imageAlt: 'Pengembangan aplikasi web dan pipeline CI/CD COMICS LAB',
    tagline:
      'Pengembangan web Frontend & Backend, pipeline DevOps, otomasi CI/CD, layanan internal lab, dan platform diseminasi riset serta praktikum.',
    description:
      'Pilar platform mengubah riset dan infrastruktur menjadi perangkat lunak yang siap digunakan. Kami merancang dan memelihara portal LMS Praktikum Pengolahan Sinyal, broker IoT MQTT untuk eksperimen terhubung, serta pipeline CI/CD terkontainerisasi agar seluruh layanan lab berjalan konsisten.',
    deliverables: [
      'Pengembangan Aplikasi Web Full-Stack (TypeScript, React, API)',
      'Containerization & Pipeline Otomasi CI/CD via GitHub Actions',
      'Operasional Portal LMS Praktikum & Portal IoT MQTT Lab',
      'Platform Visualisasi & Diseminasi Riset Terbuka',
    ],
    toolsStack: ['TypeScript', 'React', 'Node.js / FastAPI', 'Docker', 'GitHub Actions', 'Nginx / MQTT Broker'],
    roadmap: [
      {
        phase: 'Fase 1 (Bulan 1–4)',
        window: 'Q1–Q2',
        milestone:
          'Pembaruan profil web COMICS LAB dan stabilisasi deployment terkontainerisasi untuk lms.fiskomlab.com dan iot.fiskomlab.com.',
      },
      {
        phase: 'Fase 2 (Bulan 5–8)',
        window: 'Q3',
        milestone:
          'Otomasi pengujian dan pipeline CI/CD terpadu pada organisasi GitHub ComicsLab222.',
      },
      {
        phase: 'Fase 3 (Bulan 9–12)',
        window: 'Q4',
        milestone:
          'Integrasi dashboard interaktif untuk hasil simulasi komputasional dan visualisasi sinyal secara langsung di browser.',
      },
    ],
  },
];

export const ACTIVE_WORKS: ActiveWork[] = [
  {
    id: 101,
    slug: 'qml-vqc-benchmarks',
    title: 'QML & Variational Circuits',
    shortTitle: 'QML & VQC Workflow',
    tag: 'Quantum & Materials',
    category: 'Quantum & Materials',
    status: 'In Progress',
    year: '[2025–2026]',
    headline: 'Benchmarking Variational Quantum Circuits untuk klasifikasi & simulasi hibrida',
    accentColor: '#6bb6ff',
    textColor: '#0a1022',
    image: LAB_IMAGES.quantum,
    imageAlt: 'Eksperimen sirkuit kuantum variasional dan Quantum Machine Learning',
    summary:
      'Workflow eksperimen Quantum Machine Learning (QML) berbasis Qiskit dan PennyLane untuk mengevaluasi ekspresivitas ansatz, noise model, dan konvergensi optimasi hibrida.',
    highlights: [
      { value: 'Qiskit + PennyLane', label: 'Framework Simulasi Utama' },
      { value: 'Hybrid Loop', label: 'Optimasi Klasik-Kuantum' },
      { value: 'BRIN Mentored', label: 'Pendampingan Peneliti Kuantum' },
    ],
    stack: ['Python', 'Qiskit', 'PennyLane', 'PyTorch', 'Jupyter'],
    architecture:
      'Pipeline modular yang memisahkan data encoding (angle & amplitude embedding), blok parameterisasi sirkuit variasional, serta evaluator gradient berbasis parameter-shift rule.',
    currentProgress:
      'Sedang berjalan dalam tahap validasi eksperimen benchmark pada dataset uji dan penyesuaian noise simulation bersama pembimbing BRIN.',
    repoUrl: 'https://github.com/ComicsLab222/',
  },
  {
    id: 102,
    slug: 'computational-materials-workflow',
    title: 'Karakterisasi Material Komputasional',
    shortTitle: 'Materials Pipeline',
    tag: 'Quantum & Materials',
    category: 'Quantum & Materials',
    status: 'In Progress',
    year: '[2025–2026]',
    headline: 'Pipeline analisis struktur elektronik & sifat material berbasis Python',
    accentColor: '#9bc7ff',
    textColor: '#0a1022',
    image: LAB_IMAGES.materials,
    imageAlt: 'Pemodelan dan karakterisasi material komputasional',
    summary:
      'Rangkaian skrip komputasi reprodusibel untuk karakterisasi parameter kisi, struktur pita energi, dan visualisasi properti material sebagai fondasi riset tugas akhir S1.',
    highlights: [
      { value: 'Reproducible', label: 'Konfigurasi Eksperimen Terversi' },
      { value: 'Open / Closed', label: 'Pemodelan Sistem Kuantum' },
      { value: 'Git Workflow', label: 'Kolaborasi Kode Terstruktur' },
    ],
    stack: ['Python', 'NumPy', 'SciPy', 'QuTiP', 'ASE'],
    architecture:
      'Struktur proyek berbasis skrip batch yang menyimpan input geometri, parameter konvergensi, dan output visualisasi secara otomatis untuk diuji ulang di klaster lab.',
    currentProgress:
      'Tahap penyusunan skrip otomasi pra-pemrosesan dan kalibrasi parameter simulasi pada lingkungan Python terstandar.',
    repoUrl: 'https://github.com/ComicsLab222/',
  },
  {
    id: 103,
    slug: 'campus-compute-cluster',
    title: 'Campus Linux Mini-Cluster',
    shortTitle: 'Self-Hosted HPC Cluster',
    tag: 'Infrastructure',
    category: 'Infrastructure',
    status: 'Active Infra',
    year: '[Active]',
    headline: 'Klaster Linux multi-node mandiri untuk beban simulasi numerik lab',
    accentColor: '#4b93fa',
    textColor: '#0a1022',
    image: LAB_IMAGES.cluster,
    imageAlt: 'Infrastruktur klaster komputasi Linux internal COMICS LAB',
    summary:
      'Infrastruktur klaster komputasi internal yang dibangun dan dikelola mahasiswa untuk mengeksekusi simulasi Python/kuantum paralel serta menampung layanan internal lab.',
    highlights: [
      { value: 'Multi-Node', label: 'Arsitektur Klaster Linux' },
      { value: 'Job Queue', label: 'Penjadwalan Sumber Daya' },
      { value: '24/7 Telemetry', label: 'Pemantauan Beban & Suhu' },
    ],
    stack: ['Ubuntu Server', 'Linux Networking', 'SSH / WireGuard', 'Prometheus', 'Grafana'],
    architecture:
      'Pemisahan node kontrol dan node komputasi melalui jaringan privat lab, dilengkapi manajemen resource limit dan dashboard telemetri terpusat.',
    currentProgress:
      'Aktif melayani eksperimen simulasi internal anggota riset serta pengujian penjadwalan beban kerja paralel.',
    repoUrl: 'https://github.com/ComicsLab222/',
  },
  {
    id: 104,
    slug: 'lms-pengolahan-sinyal',
    title: 'Portal LMS Praktikum',
    shortTitle: 'lms.fiskomlab.com',
    tag: 'Web & DevOps',
    category: 'Web & DevOps',
    status: 'Internal Platform',
    year: '[Production]',
    headline: 'Platform LMS khusus untuk Praktikum Pengolahan Sinyal Teknik Fisika',
    accentColor: '#8bd0ff',
    textColor: '#0a1022',
    image: LAB_IMAGES.signal,
    imageAlt: 'Portal LMS Praktikum Pengolahan Sinyal Teknik Fisika Telkom University',
    summary:
      'Sistem Learning Management System mandiri yang dikelola COMICS LAB untuk mendistribusikan modul komputasional, dataset sinyal, dan alur asistensi praktikum mahasiswa S1.',
    highlights: [
      { value: 'Live Portal', label: 'lms.fiskomlab.com' },
      { value: 'Signal Lab', label: 'Praktikum Pengolahan Sinyal' },
      { value: 'Self-Hosted', label: 'Dikelola Tim Web & SysAdmin' },
    ],
    stack: ['Web Full-Stack', 'Docker', 'Nginx Reverse Proxy', 'PostgreSQL', 'Python Modules'],
    architecture:
      'Layanan web terkontainerisasi dengan reverse proxy HTTPS, autentikasi mahasiswa praktikum, serta repositori modul interaktif pengolahan sinyal.',
    currentProgress:
      'Beroperasi aktif di domain lms.fiskomlab.com untuk mendukung kegiatan akademik Praktikum Pengolahan Sinyal.',
    repoUrl: 'https://github.com/ComicsLab222/',
    liveUrl: 'https://lms.fiskomlab.com',
  },
  {
    id: 105,
    slug: 'iot-mqtt-telemetry',
    title: 'Portal IoT MQTT Lab',
    shortTitle: 'iot.fiskomlab.com',
    tag: 'Web & DevOps',
    category: 'Web & DevOps',
    status: 'Active Infra',
    year: '[Production]',
    headline: 'Broker MQTT & dashboard telemetri real-time untuk eksperimen IoT',
    accentColor: '#a5b9ff',
    textColor: '#0a1022',
    image: LAB_IMAGES.iot,
    imageAlt: 'Portal IoT MQTT dan akuisisi data sensor COMICS LAB',
    summary:
      'Infrastruktur komunikasi pesan ringan berbasis protokol MQTT dan antarmuka web monitoring untuk akuisisi data sensor serta integrasi eksperimen instrumentasi fisika.',
    highlights: [
      { value: 'Live Broker', label: 'iot.fiskomlab.com' },
      { value: 'MQTT Pub/Sub', label: 'Latensi Rendah Real-Time' },
      { value: 'Web Dashboard', label: 'Visualisasi Stream Data' },
    ],
    stack: ['MQTT Broker', 'WebSockets', 'Docker', 'TypeScript', 'Node.js'],
    architecture:
      'Arsitektur publish-subscribe terisolasi per topik eksperimen dengan jembatan WebSocket untuk pemantauan langsung pada peramban.',
    currentProgress:
      'Aktif melayani konektivitas perangkat IoT dan pengujian aliran data sensor di lingkungan lab.',
    repoUrl: 'https://github.com/ComicsLab222/',
    liveUrl: 'https://iot.fiskomlab.com',
  },
  {
    id: 106,
    slug: 'comics-devops-stack',
    title: 'Lab DevOps & Container Stack',
    shortTitle: 'CI/CD & Infra Templates',
    tag: 'Infrastructure',
    category: 'Infrastructure',
    status: 'Open Source',
    year: '[2025–2026]',
    headline: 'Template Docker Compose & CI/CD pipeline untuk seluruh layanan lab',
    accentColor: '#c3dfff',
    textColor: '#0a1022',
    image: LAB_IMAGES.terminal,
    imageAlt: 'Otomasi CI/CD dan orkestrasi kontainer COMICS LAB',
    summary:
      'Kumpulan konfigurasi Infrastructure-as-Code, Dockerfile terstandar, dan workflow GitHub Actions agar mahasiswa dapat men-deploy layanan riset secara cepat dan aman.',
    highlights: [
      { value: 'CI/CD Auto', label: 'Build & Deploy Otomatis' },
      { value: 'Dockerized', label: 'Isolasi Lingkungan Reprodusibel' },
      { value: 'GitHub Org', label: 'github.com/ComicsLab222' },
    ],
    stack: ['Docker', 'GitHub Actions', 'Nginx', 'Bash', 'Linux'],
    architecture:
      'Pipeline Git-push ke kontainer produksi dengan pemeriksaan build TypeScript/Python otomatis dan manajemen environment terenkripsi.',
    currentProgress:
      'Terus dikembangkan secara terbuka sebagai tulang punggung deployment portal LMS, IoT, dan web profil lab.',
    repoUrl: 'https://github.com/ComicsLab222/',
  },
];

export const ACADEMICS_DATA = {
  overview:
    'COMICS LAB mengelola secara resmi praktikum komputasional untuk mata kuliah Pengolahan Sinyal di Prodi Teknik Fisika Telkom University—menjembatani teori matematika sinyal dengan implementasi pemrograman modern.',
  practicumModules: [
    {
      code: 'MOD-01',
      title: 'Sinyal & Sistem Waktu-Diskrit',
      description:
        'Representasi sinyal waktu-diskrit, sampling, kuantisasi, konvolusi, serta pemodelan respons impuls sistem LTI menggunakan Python.',
    },
    {
      code: 'MOD-02',
      title: 'Analisis Domain Frekuensi & FFT',
      description:
        'Transformasi Fourier Diskrit (DFT/FFT), analisis spektrum daya, fenomena aliasing, serta windowing untuk sinyal riil.',
    },
    {
      code: 'MOD-03',
      title: 'Perancangan Filter Digital (FIR & IIR)',
      description:
        'Sintesis filter low-pass, high-pass, dan band-pass, analisis respons frekuensi-fase, serta evaluasi stabilitas pole-zero.',
    },
    {
      code: 'MOD-04',
      title: 'Pipeline Pemrosesan Sinyal Komputasional',
      description:
        'Akuisisi sinyal sensor, penghilangan derau (denoising), ekstraksi fitur spektral, hingga integrasi dengan stream data lab.',
    },
  ],
  practicumTools: [
    'Python 3',
    'NumPy & SciPy',
    'Matplotlib',
    'Jupyter Notebook',
    'LMS FiskomLab',
    'MQTT Telemetry',
  ],
  talentPipeline: [
    {
      step: '01',
      stage: 'Praktikan Pengolahan Sinyal',
      description:
        'Mahasiswa S1 membangun fondasi pemrograman numerik, analisis spektral FFT, dan disiplin komputasi reprodusibel.',
    },
    {
      step: '02',
      stage: 'Peserta Study Group',
      description:
        'Pendalaman lintas tiga pilar melalui sesi peer-learning mingguan: Quantum & Materials, Klaster Linux, atau Web & DevOps.',
    },
    {
      step: '03',
      stage: 'Anggota Riset / Asisten Lab',
      description:
        'Terlibat aktif dalam proyek klaster & web, asistensi praktikum, serta riset tugas akhir dengan bimbingan peneliti BRIN.',
    },
  ],
};

export const PIPELINE_CARDS = [
  {
    id: 'practicum',
    title: 'Praktikum Pengolahan Sinyal',
    bgClass: 'bg-grey-900',
    textClass: 'text-white',
    rotate: 4,
    image: LAB_IMAGES.signal,
    imageAlt: 'Praktikum komputasional Pengolahan Sinyal Teknik Fisika',
    paragraphs: [
      'COMICS LAB mengelola penuh praktikum komputasional mata kuliah Pengolahan Sinyal untuk mahasiswa S1 Teknik Fisika Telkom University.',
      'Dari sinyal waktu-diskrit, FFT, hingga desain filter digital—semua terhubung melalui portal resmi lms.fiskomlab.com.',
    ],
    ctaLabel: 'Buka Portal LMS ↗',
    ctaHref: LAB_CONFIG.lmsUrl,
  },
  {
    id: 'mentorship',
    title: 'Study Group & Bimbingan BRIN',
    bgClass: 'bg-mint',
    textClass: 'text-grey-900',
    rotate: 8,
    image: LAB_IMAGES.team,
    imageAlt: 'Kolaborasi mahasiswa dan pendampingan riset BRIN',
    paragraphs: [
      'Jalur regenerasi talenta dari Praktikan → Peserta Study Group → Anggota Riset / Asisten Lab.',
      'Riset komputasional & kuantum kami didampingi langsung oleh Peneliti Pembimbing dari BRIN (Bidang Kuantum & Komputasi) serta dosen pembina prodi.',
    ],
  },
  {
    id: 'build-in-public',
    title: 'Build in Public',
    bgClass: 'bg-white',
    textClass: 'text-grey-900',
    rotate: 12,
    image: LAB_IMAGES.cluster,
    imageAlt: 'Pengembangan klaster dan repositori terbuka COMICS LAB',
    paragraphs: [
      'Sebagai laboratorium riset tahap awal yang digerakkan mahasiswa S1, kami membangun kredibilitas lewat kode nyata, infrastruktur klaster self-hosted, dan catatan teknis terbuka.',
      'Setiap eksperimen didokumentasikan secara transparan di GitHub ComicsLab222 dan Lab Notes.',
    ],
  },
];

export const LAB_NOTES: LabNote[] = [
  {
    slug: 'membangun-mini-cluster-linux-kampus',
    category: 'Infrastructure',
    title: 'Catatan Arsitektur: Membangun Mini-Cluster Linux Mandiri untuk Simulasi Lab',
    author: '[Nama Lead Infrastruktur & SysAdmin]',
    authorRole: 'Lead Compute Infrastructure & SysAdmin',
    authorAvatar: LAB_IMAGES.cluster,
    readTime: '8 mnt',
    date: 'Catatan Teknis #01',
    image: LAB_IMAGES.cluster,
    imageAlt: 'Arsitektur mini-cluster Linux COMICS LAB',
    excerpt:
      'Bagaimana mahasiswa S1 merancang topologi jaringan privat, manajemen SSH, dan penjadwalan job simulasi Python di atas perangkat keras lab.',
    codeSnippet: {
      title: 'inventory/cluster-nodes.yml (Contoh Konfigurasi Node)',
      language: 'yaml',
      code: `all:
  vars:
    ansible_user: comics-admin
    python_env: /opt/comics/venv-quantum
  children:
    headnode:
      hosts:
        comics-head-01: { ansible_host: 10.70.10.10 }
    compute:
      hosts:
        comics-node-01: { ansible_host: 10.70.10.11, cores: 16 }
        comics-node-02: { ansible_host: 10.70.10.12, cores: 16 }`,
    },
    body: [
      'Menjalankan eksperimen Quantum Machine Learning dan karakterisasi material pada laptop pribadi cepat menemui batas memori dan waktu komputasi. Karena itu, salah satu inisiatif perdana COMICS LAB adalah membangun mini-cluster Linux self-hosted yang bisa diakses bersama oleh anggota riset.',
      'Kami memisahkan satu head node untuk autentikasi, Git runner, dan pemantauan Prometheus/Grafana, sementara worker node didedikasikan penuh untuk eksekusi skrip Python paralel dan kontainerisasi layanan.',
      'Dengan memperlakukan infrastruktur sebagai kode (Infrastructure-as-Code), setiap asisten baru dapat mempelajari administrasi sistem Linux, jaringan internal, hingga debugging performa secara langsung—menjadikan pilar engine fondasi nyata bagi pilar sains.',
    ],
  },
  {
    slug: 'eksplorasi-variational-quantum-circuits-qml',
    category: 'Quantum & Materials',
    title: 'Eksplorasi Variational Quantum Circuits (VQC) untuk Quantum Machine Learning',
    author: '[Nama Lead Quantum & Materials]',
    authorRole: 'Lead Quantum & Computational Materials',
    authorAvatar: LAB_IMAGES.quantum,
    readTime: '11 mnt',
    date: 'Catatan Teknis #02',
    image: LAB_IMAGES.quantum,
    imageAlt: 'Diagram eksperimen Variational Quantum Circuits untuk QML',
    excerpt:
      'Ringkasan eksperimen awal membandingkan feature map dan kedalaman ansatz pada simulator Qiskit & PennyLane di bawah bimbingan peneliti BRIN.',
    codeSnippet: {
      title: 'qml_ansatz_benchmark.py (Cuplikan Eksperimen)',
      language: 'python',
      code: `import pennylane as qml
from pennylane import numpy as np

dev = qml.device("default.qubit", wires=4)

@qml.qnode(dev)
def vqc_circuit(features, weights):
    qml.AngleEmbedding(features, wires=range(4), rotation="Y")
    qml.StronglyEntanglingLayers(weights, wires=range(4))
    return qml.expval(qml.PauliZ(0))`,
    },
    body: [
      'Dalam Quantum Machine Learning (QML), tantangan utama pada era NISQ bukan sekadar menyusun gerbang kuantum, melainkan memahami trade-off antara ekspresivitas sirkuit dan fenomena barren plateaus.',
      'Melalui sesi diskusi rutin bersama peneliti pembimbing dari BRIN, tim kami menyusun serangkaian eksperimen terkontrol untuk menguji variasi angle embedding dan lapisan entanglement menggunakan Qiskit dan PennyLane.',
      'Seluruh hasil benchmark dicatat secara sistematis dalam repositori lab agar dapat direproduksi oleh mahasiswa S1 lain yang baru bergabung ke Study Group Kuantum.',
    ],
  },
  {
    slug: 'visualisasi-fft-aliasing-pengolahan-sinyal',
    category: 'Signal Processing',
    title: 'Memahami Aliasing & Kebocoran Spektral FFT untuk Praktikum Pengolahan Sinyal',
    author: '[Nama Koordinator Praktikum]',
    authorRole: 'Koordinator Praktikum Pengolahan Sinyal',
    authorAvatar: LAB_IMAGES.signal,
    readTime: '6 mnt',
    date: 'Catatan Teknis #03',
    image: LAB_IMAGES.signal,
    imageAlt: 'Visualisasi analisis spektrum FFT dan fenomena aliasing sinyal',
    excerpt:
      'Panduan konseptual dan skrip Python ringkas di balik modul Praktikum Pengolahan Sinyal untuk mendemonstrasikan Nyquist rate dan windowing.',
    codeSnippet: {
      title: 'fft_windowing_demo.py (Modul Praktikum)',
      language: 'python',
      code: `import numpy as np

fs = 1000.0  # Frekuensi sampling (Hz)
t = np.arange(0, 1.0, 1.0 / fs)
x = np.sin(2 * np.pi * 120 * t) + 0.5 * np.sin(2 * np.pi * 310 * t)
spectrum = np.abs(np.fft.rfft(x * np.hanning(len(x))))`,
    },
    body: [
      'Salah satu konsep paling sering disalahpahami saat pertama kali mempraktikkan Fast Fourier Transform (FFT) adalah mengapa puncak frekuensi melebar ke bin tetangga ketika durasi cuplikan tidak memuat jumlah siklus yang bulat.',
      'Pada modul Praktikum Pengolahan Sinyal di lms.fiskomlab.com, kami mengajak praktikan membandingkan langsung efek rectangular window versus Hann window menggunakan sinyal sintetis dan data sensor nyata.',
      'Pendekatan komputasional ini membantu mahasiswa Teknik Fisika melihat kaitan erat antara teori transformasi kontinu, batasan sampling Nyquist, dan implementasi kode numerik yang bersih.',
    ],
  },
];

export const PEOPLE_DATA: {
  advisors: Advisor[];
  coreMaintainers: LabMember[];
  members: LabMember[];
} = {
  advisors: [
    {
      id: 'brin-advisor',
      name: '[Nama Peneliti Pembimbing – BRIN]',
      title: 'Pembimbing Riset (Bidang Kuantum & Komputasi)',
      affiliation: 'Badan Riset dan Inovasi Nasional (BRIN) — Mentor Riset Eksternal',
      focus:
        'Pendampingan metodologi riset, arah topik Quantum Machine Learning, algoritma kuantum, dan karakterisasi material komputasional.',
      badges: ['Peneliti BRIN', 'Quantum & Computation', 'Research Advisor'],
      scholarUrl: '[URL Google Scholar Pembimbing BRIN]',
      orcidUrl: '[URL ORCID Pembimbing BRIN]',
    },
    {
      id: 'faculty-advisor',
      name: '[Nama Dosen Pembina]',
      title: 'Dosen Pembina Laboratorium',
      affiliation: 'Program Studi Teknik Fisika, Telkom University',
      focus:
        'Pembinaan akademik laboratorium, kurasi Praktikum Pengolahan Sinyal, serta penyelarasan riset tugas akhir mahasiswa S1.',
      badges: ['Dosen Pembina', 'Teknik Fisika Tel-U', 'Signal Processing'],
      scholarUrl: '[URL Google Scholar Dosen Pembina]',
      orcidUrl: '[URL ORCID Dosen Pembina]',
    },
  ],
  coreMaintainers: [
    {
      id: 'lead-coord',
      name: '[Nama Koordinator Lab]',
      roleTitle: 'Koordinator Lab & Inisiator Ekosistem',
      pillar: 'Full-Stack Scientific Computing',
      badges: ['Quantum Research', 'Practicum TA'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Mahasiswa S1 Teknik Fisika',
    },
    {
      id: 'lead-quantum',
      name: '[Nama Lead Quantum & Materials]',
      roleTitle: 'Lead Pilar Quantum & Computational Materials',
      pillar: 'The Science',
      badges: ['Quantum Research', 'Practicum TA'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Mahasiswa S1 Teknik Fisika',
    },
    {
      id: 'lead-infra',
      name: '[Nama Lead Infrastruktur & SysAdmin]',
      roleTitle: 'Lead Pilar Compute Infrastructure & SysAdmin',
      pillar: 'The Engine',
      badges: ['SysAdmin'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Mahasiswa S1 Teknik Fisika',
    },
    {
      id: 'lead-web',
      name: '[Nama Lead Web & DevOps]',
      roleTitle: 'Lead Pilar Web Engineering & DevOps',
      pillar: 'The Platform',
      badges: ['WebDev', 'Practicum TA'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Mahasiswa S1 Teknik Fisika',
    },
  ],
  members: [
    {
      id: 'mem-1',
      name: '[Nama Anggota Riset 1]',
      roleTitle: 'Anggota Riset — Quantum Simulation & QML',
      pillar: 'Quantum & Materials',
      badges: ['Quantum Research'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
    {
      id: 'mem-2',
      name: '[Nama Anggota Riset 2]',
      roleTitle: 'Anggota Riset — Material Characterization',
      pillar: 'Quantum & Materials',
      badges: ['Quantum Research', 'Practicum TA'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
    {
      id: 'mem-3',
      name: '[Nama Anggota Infra 1]',
      roleTitle: 'SysAdmin & Cluster Operations',
      pillar: 'Compute Infrastructure',
      badges: ['SysAdmin'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
    {
      id: 'mem-4',
      name: '[Nama Anggota Web & DevOps 1]',
      roleTitle: 'Full-Stack Developer & CI/CD Maintainer',
      pillar: 'Web & DevOps',
      badges: ['WebDev'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
    {
      id: 'mem-5',
      name: '[Nama Koordinator Praktikum]',
      roleTitle: 'Koordinator Asisten Praktikum Pengolahan Sinyal',
      pillar: 'Academics & Platform',
      badges: ['Practicum TA', 'WebDev'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
    {
      id: 'mem-6',
      name: '[Nama Asisten Praktikum 1]',
      roleTitle: 'Asisten Praktikum Pengolahan Sinyal',
      pillar: 'Academics',
      badges: ['Practicum TA'],
      githubUrl: 'https://github.com/ComicsLab222/',
      cohort: 'Angkatan [202X]',
    },
  ],
};

export const JOIN_PATHWAYS = [
  {
    id: 'study-group',
    badge: 'Track 01',
    title: 'Study Group',
    summary:
      'Masuk lewat sesi belajar mingguan lintas tiga pilar: Python ilmiah & QML, administrasi server Linux, atau pengembangan web & DevOps.',
    criteria: 'Terbuka untuk mahasiswa S1 Telkom University dengan rasa ingin tahu teknis tinggi.',
  },
  {
    id: 'tugas-akhir',
    badge: 'Track 02',
    title: 'Kolaborasi Tugas Akhir (TA)',
    summary:
      'Kerjakan topik skripsi/TA di bidang material komputasional, QML, atau infrastruktur HPC dengan akses klaster lab dan pendampingan peneliti BRIN.',
    criteria: 'Mahasiswa tingkat akhir Teknik Fisika atau prodi terkait yang selaras dengan pilar lab.',
  },
  {
    id: 'open-recruitment',
    badge: 'Track 03',
    title: 'Open Recruitment Lab & Asisten',
    summary:
      'Bergabung sebagai maintainer infrastruktur, developer portal LMS/IoT, atau asisten Praktikum Pengolahan Sinyal.',
    criteria: 'Rekrutmen berkala tiap semester dengan seleksi portofolio GitHub atau proyek teknis kecil.',
  },
];

export const LAB_CULTURE_PILLARS = [
  {
    title: 'Git-Based Collaboration',
    description:
      'Setiap riset, modul praktikum, hingga konfigurasi server dikelola lewat GitHub, pull request, dan dokumentasi terbuka.',
  },
  {
    title: 'Peer Learning Tanpa Sekat',
    description:
      'Mahasiswa tingkat awal dan tingkat akhir belajar berdampingan memecahkan masalah numerik, jaringan, dan arsitektur kode.',
  },
  {
    title: 'Hands-On Cluster & SysAdmin',
    description:
      'Bukan sekadar teori di kertas—anggota merakit, memantau, dan mengoptimalkan server klaster serta layanan web sungguhan.',
  },
  {
    title: 'Direct BRIN Research Mentorship',
    description:
      'Diskusi metodologi dan arah riset komputasional & kuantum dibimbing langsung oleh peneliti praktisi dari BRIN.',
  },
];
