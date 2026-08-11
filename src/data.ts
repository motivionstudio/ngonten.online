import { WhoCanJoinItem, FeatureCard, FlowStep, CommunityMessage, FaqItem } from './types';

export const WHO_CAN_JOIN: WhoCanJoinItem[] = [
  {
    id: '1',
    icon: 'Clapperboard',
    title: 'Baru mau mulai YouTube',
    description: 'Belum punya video pertama dan bingung langkah awal? Kamu di tempat yang tepat.'
  },
  {
    id: '2',
    icon: 'Smartphone',
    title: 'Sudah punya channel',
    description: 'Sudah upload beberapa video tapi merasa stuck atau butuh teman diskusi.'
  },
  {
    id: '3',
    icon: 'Palette',
    title: 'Suka membuat konten',
    description: 'Punya hobi merekam, bercerita, atau bikin karya digital di platform apa pun.'
  },
  {
    id: '4',
    icon: 'Lightbulb',
    title: 'Sering kehabisan ide',
    description: 'Suka bingung mau bikin video apa minggu ini dan butuh sudut pandang baru.'
  },
  {
    id: '5',
    icon: 'BarChart3',
    title: 'Ingin memahami Analytics',
    description: 'Ingin tahu cara membaca grafik CTR, retention, dan performa video bersama.'
  },
  {
    id: '6',
    icon: 'Rocket',
    title: 'Ingin berkembang bersama creator lain',
    description: 'Mau punya lingkungan positif yang saling mendukung tanpa rasa takut di-judge.'
  }
];

export const FLOW_STEPS: FlowStep[] = [
  {
    step: '01',
    title: 'SHARE',
    subtitle: 'Berbagi Cerita & Tantangan',
    description: 'Bagikan apa yang sedang kamu kerjakan, ide yang ingin dicoba, atau kendala yang ditemui.',
    color: 'from-red-500 to-rose-600'
  },
  {
    step: '02',
    title: 'LEARN',
    subtitle: 'Belajar dari Pengalaman Nyata',
    description: 'Dapatkan masukan langsung dari sesama creator yang mengalami hal serupa.',
    color: 'from-rose-500 to-red-600'
  },
  {
    step: '03',
    title: 'CREATE',
    subtitle: 'Langsung Eksekusi & Coba',
    description: 'Praktikkan ilmu dan masukan baru untuk video atau kontenmu selanjutnya.',
    color: 'from-red-600 to-orange-600'
  },
  {
    step: '04',
    title: 'GROW',
    subtitle: 'Tumbuh Bersama-sama',
    description: 'Evaluasi hasil, rayakan progress kecil, dan terus berkembang setiap harinya.',
    color: 'from-orange-600 to-red-500'
  }
];

export const WHAT_YOU_CAN_DO: FeatureCard[] = [
  {
    id: 'tanya',
    icon: 'MessageSquare',
    title: 'Tanya & Diskusi',
    description: 'Tanyakan apa pun seputar pengalaman membuat konten. Tidak ada pertanyaan yang terlalu konyol atau sepele.',
    badge: '💬 Diskusi Bebas',
    exampleText: '"Teman-teman, gimana ya cara bikin opening video biar orang gak langsung scroll?"'
  },
  {
    id: 'share-exp',
    icon: 'Target',
    title: 'Share Pengalaman',
    description: 'Bagikan apa yang berhasil, apa yang gagal, dan apa yang kamu pelajari dari proses ngontenmu.',
    badge: '🎯 Cerita Proses',
    exampleText: '"Pengalamanku ubah judul video dari bahasa baku ke kalimat tanya, CTR naik 4%!"'
  },
  {
    id: 'review-thumb',
    icon: 'Image',
    title: 'Review Thumbnail',
    description: 'Minta pendapat anggota lain tentang thumbnail dan judul sebelum videomu dirilis.',
    badge: '🖼️ Feedback Visual',
    exampleText: '"Ada 2 opsi thumbnail buat video besok, mending yang A warna merah atau B warna kuning?"'
  },
  {
    id: 'analytics',
    icon: 'TrendingUp',
    title: 'Share Analytics',
    description: 'Diskusikan performa video dan pengalaman masing-masing untuk memahami algoritma secara natural.',
    badge: '📊 Bedah Data',
    exampleText: '"Retention videoku drop di menit ke 1:30. Setelah aku cek, ternyata di situ ada jeda terlalu lama."'
  },
  {
    id: 'ide',
    icon: 'Sparkles',
    title: 'Ide Konten',
    description: 'Saling berbagi ide dan inspirasi saat kamu merasa buntu atau butuh topik segar.',
    badge: '💡 Brainstorming',
    exampleText: '"Lagi ramai topik seputar mic murah di bawah 100rb, ada yang pernah coba review belum?"'
  },
  {
    id: 'pencapaian',
    icon: 'Award',
    title: 'Share Pencapaian',
    description: 'Rayakan progress kecil maupun besar bersama komunitas yang mengerti perjuanganmu.',
    badge: '🏆 Celebration',
    exampleText: '"Alhamdulillah akhirnya tembus 100 subscriber pertama! Terima kasih masukannya guys!"'
  }
];

export const MOCK_COMMUNITY_MESSAGES: CommunityMessage[] = [
  {
    id: 'm1',
    sender: 'Budi (Pemula YouTube)',
    role: 'Baru 1 bulan bikin konten',
    avatarBg: 'bg-red-500/20 text-red-400 border-red-500/30',
    time: 'Baru saja',
    topic: 'thumbnail',
    message: 'Halo teman-teman! Saya mau rilis video pertama besok. Boleh minta sarannya untuk warna font di thumbnail ini biar kelihatan jelas di HP?',
    repliesCount: 8
  },
  {
    id: 'm2',
    sender: 'Rina (Creator Motovlog)',
    role: 'Sama-sama belajar',
    avatarBg: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    time: '12 menit lalu',
    topic: 'analytics',
    message: 'Mau cerita, kemarin aku cobain ubah 3 detik pertama video sesuai diskusi minggu lalu. Ternyata grafik pembeli (retention) naik drastis! Seneng banget 😭🔥',
    repliesCount: 14
  },
  {
    id: 'm3',
    sender: 'Dimas (Gaming & Tech)',
    role: 'Member sejak awal',
    avatarBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    time: '45 menit lalu',
    topic: 'discussion',
    message: 'Ada yang pernah ngalamin audio pecah pas pakai mic HP bawaan? Mending diedit lewat CapCut atau pakai Adobe Podcast Enhance ya?',
    repliesCount: 11
  }
];

export const FREE_BENEFITS = [
  'Gratis bergabung',
  'Gratis berdiskusi',
  'Gratis berbagi pengalaman',
  'Gratis bertanya',
  'Gratis belajar bersama'
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apakah benar-benar 100% Gratis?',
    answer: 'Ya, 100% GRATIS! Tidak ada biaya pendaftaran, tidak ada biaya bulanan, dan tidak ada materi tersembunyi yang dijual di dalam grup.'
  },
  {
    question: 'Apakah ini tempat kursus atau sekolah creator?',
    answer: 'Bukan. Ngonten Online adalah komunitas independen. Tidak ada guru, tidak ada murid, dan tidak ada kurikulum kaku. Semua anggota belajar bersama dan saling berbagi pengalaman.'
  },
  {
    question: 'Saya belum punya channel YouTube dan belum pernah bikin video, apakah boleh gabung?',
    answer: 'Sangat boleh! Komunitas ini dirancang justru untuk orang yang ingin mulai dari nol. Kamu bisa bertanya langkah pertama dan terinspirasi dari teman-teman lain.'
  },
  {
    question: 'Apakah harus aktif posting dan mengobrol setiap hari?',
    answer: 'Tidak harus. Kamu bisa menyimak diskusi saat senggang, bertanya saat butuh bantuan, atau berbagi perkembangan kapan pun kamu mau.'
  },
  {
    question: 'Apakah komunitas ini hanya untuk creator YouTube?',
    answer: 'Fokus awal kami memang banyak membahas YouTube, tetapi sangat terbuka untuk semua jenis content creator (Instagram, TikTok, Shorts, Podcast, Blog, dll).'
  }
];
