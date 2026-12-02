export type LibraryCategory = "Fantasi" | "Pengetahuan";

export type LibraryEntry = {
  id: string;
  title: string;
  category: LibraryCategory;
  description: string;
  readTime: string;
  cover: string;
  accent: string;
  content: string[];
};

export const libraryEntries: LibraryEntry[] = [
  {
    id: "surat-dari-bulan",
    title: "Surat dari Bulan",
    category: "Fantasi",
    description: "Gara-gara nggak bisa tidur jam dua pagi, malah nemu kertas nyasar di pot bunga.",
    readTime: "4 menit",
    cover: "☾",
    accent: "from-indigo-200/30 via-violet-200/10 to-slate-900/10",
    content: [
      "Jam 01.40 pagi, mata Nara masih melek padahal besok pagi ada urusan. Kipas angin muter pelan di pojok kamar, HP udah ditaruh agak jauh biar nggak keterusan scroll, tapi isi kepalanya malah rame sendiri.",
      "Karena agak gerah, Nara geser tirai terus buka jendela kamar. Di atas pot kaktus kecil di pinggiran jendela, ada lipatan kertas sobekan buku tulis. Nggak ada nama dan nggak ada perangko, cuma gambar bulan sabit agak miring pakai pulpen biru biasa.",
      "Pas dibuka, tulisannya singkat banget: “Udah malem. Yang belum kelar hari ini, biarin aja dulu. Besok masih ada pagi.” Di bawahnya ada gambar bintang kecil yang keliatannya digambar buru-buru.",
      "Entah itu kertas punya tetangga yang ketiup angin atau beneran lagi nyasar ke situ, Nara ketawa kecil lalu melipatnya lagi. Kertasnya sekarang diselipin di buku yang lagi dibaca. Tiap kali kepalanya mulai penuh tengah malam, dia tinggal buka jendela sebentar, ngelihat langit, terus balik merem.",
    ],
  },
  {
    id: "toko-payung",
    title: "Toko Payung di Ujung Gang",
    category: "Fantasi",
    description: "Kios kecil yang bukanya cuma pas mendung, penjaganya lebih hobi seduh teh.",
    readTime: "5 menit",
    cover: "☂",
    accent: "from-cyan-100/30 via-blue-200/10 to-slate-900/10",
    content: [
      "Di ujung jalan kecil yang jarang dilewatin mobil, ada satu kios kayu yang lampunya kuning redup. Anehnya, pas hari cerah pintunya selalu gembokan. Kios itu baru buka pas awan mulai gelap dan gerimis turun.",
      "Bapak penjaga kiosnya santai banget. Nggak pernah manggil orang lewat atau pasang papan diskon. Kerjaannya di dalem cuma duduk di kursi plastik, nyeduh teh tawar hangat, sambil dengerin suara hujan di atap seng.",
      "Suatu sore, ada anak sekolah mampir sambil neduh, seragamnya udah basah setengah karena kehujanan di jalan. Bapak itu langsung ngasih payung kuning yang gagangnya udah agak lecet. “Pake aja dulu, Dek. Nggak usah bayar. Nanti kalau ketemu orang lain yang lebih butuh, kasihin aja ke dia.”",
      "Beberapa tahun lewat, payung kuning itu udah entah pindah ke tangan siapa aja. Ada yang pernah jahit ulang bagian pinggirnya yang robek, ada yang ganti talinya pakai tali sepatu. Kadang hal-hal baik emang jalannya muter jauh dulu, sebelum balik lagi ke sekitar kita.",
    ],
  },
  {
    id: "peta-kecil",
    title: "Peta Kecil untuk Pulang",
    category: "Fantasi",
    description: "Nyasar sebentar gara-gara kertas terbang, malah ketemu sudut jalan yang baru.",
    readTime: "3 menit",
    cover: "⌁",
    accent: "from-amber-100/25 via-rose-200/10 to-slate-900/10",
    content: [
      "Lio punya kebiasaan unik kalau lagi jalan kaki ke danau dekat rumahnya. Dia suka bikin peta kecil di kertas struk belanja bekas. Patokannya bukan nama jalan, tapi hal-hal random yang dia temuin di pinggir trotoar.",
      "Di peta itu ada tanda silang buat pohon mangga yang tumbuhnya miring, bulatan kecil buat toko roti yang baunya selalu kecium dari jarak sepuluh meter, sama kotak buat bangku taman yang cat hijaunya udah ngelupas.",
      "Suatu sore pas lagi jalan, kertas itu lepas dari saku jaket dan kebawa angin masuk ke gang kecil yang belum pernah dia lewati. Lio sempat lari ngejar sampai agak jauh dan mulai bingung arah pulang.",
      "Pas lagi tengok kanan-kiri nyari jalan keluar, dia malah ngelihat pohon mangga miring yang sama, cuma sekarang kelihatan dari sisi belakangnya. Ternyata jalannya nggak hilang ke mana-mana, dia cuma baru pertama kali lihat dari arah yang beda.",
    ],
  },
  {
    id: "langit-biru",
    title: "Kenapa Langit Warnanya Biru?",
    category: "Pengetahuan",
    description: "Padahal cahaya matahari warnanya putih, kok bisa pas siang langitnya biru?",
    readTime: "2 menit",
    cover: "◌",
    accent: "from-sky-200/30 via-blue-300/10 to-slate-900/10",
    content: [
      "Pernah kepikiran nggak, cahaya matahari itu kan sebenernya gabungan banyak warna yang kelihatan putih. Terus kenapa pas siang hari langit di atas kita warnanya biru, bukan putih atau bening kayak kaca?",
      "Jadi pas cahaya matahari masuk ke atmosfer Bumi, dia nabrak jutaan molekul gas kecil di udara. Di sini terjadi proses yang namanya hamburan cahaya. Setiap warna punya ukuran gelombang yang beda-beda.",
      "Warna merah dan oranye gelombangnya panjang dan santai, jadi gampang lewat lurus tanpa banyak belok. Sementara warna biru gelombangnya pendek dan rapet, alhasil dia paling gampang nabrak molekul udara terus kepental ke segala arah di atas kepala kita. Makanya langit kelihatan penuh warna biru.",
      "Nah, pas sore atau mau magrib, posisi matahari lebih rendah, jadi cahayanya harus nembus lapisan udara yang jauh lebih tebal. Cahaya birunya udah keburu kepental dan habis di tengah jalan sebelum nyampe ke mata kita, makanya yang tersisa dan lolos cuma warna jingga, merah, dan keemasan.",
    ],
  },
  {
    id: "gurita",
    title: "Gurita, Hewan Paling Random di Laut",
    category: "Pengetahuan",
    description: "Punya tiga jantung, darah warna biru, dan otaknya nyebar sampai ke lengan.",
    readTime: "2 menit",
    cover: "✳",
    accent: "from-teal-200/30 via-emerald-200/10 to-slate-900/10",
    content: [
      "Kalau disuruh nyebut hewan laut yang paling unik dan agak nyeleneh, gurita jelas masuk daftar paling atas. Anatomi tubuhnya aja beda jauh sama kebanyakan hewan yang kita kenal di darat.",
      "Gurita punya tiga jantung dan darah yang warnanya biru karena mengandung tembaga, bukan zat besi kayak darah manusia. Yang lebih gokil lagi, dua pertiga sel sarafnya bukan numpuk di kepala, tapi nyebar di delapan lengannya.",
      "Artinya, tiap lengan gurita bisa mikir dan nyoba-nyoba sendiri tanpa harus nunggu perintah dari otak utama. Itu sebabnya mereka jago banget muter tutup toples makanan, nginget jalan keluar, dan gonta-ganti warna serta tekstur kulit dalam hitungan detik buat ngumpet.",
      "Di beberapa akuarium penelitian, ada aja cerita gurita yang diam-diam keluar lewat celah kecil pas malem cuma buat pindah ke akuarium sebelah nyari camilan, terus balik lagi sebelum pagi. Cerdasnya kadang bikin para peneliti geleng-geleng kepala.",
    ],
  },
  {
    id: "pohon-tua",
    title: "Cara Pohon Berbagi di Bawah Tanah",
    category: "Pengetahuan",
    description: "Ternyata akar pohon di hutan diem-diem nyambung lewat jaringan jamur.",
    readTime: "3 menit",
    cover: "❋",
    accent: "from-lime-200/25 via-green-200/10 to-slate-900/10",
    content: [
      "Sekilas pohon di hutan kelihatan berdiri sendiri-sendiri, kayak masing-masing sibuk rebutan cahaya matahari. Tapi kalau kita ngintip ke bawah tanah, ceritanya beda banget.",
      "Di dalam tanah, akar pohon-pohon itu nempel sama benang halus dari jamur bernama mikoriza. Jaringan jamur ini nyambungin akar satu pohon ke pohon lain sampai puluhan meter jauhnya. Para ahli biologi sering bercanda nyebutnya “Wood Wide Web”, alias internetnya hutan.",
      "Lewat jaringan ini, mereka barter nutrisi. Pohon ngasih gula hasil fotosintesis buat si jamur, terus jamur bantu nyariin air dan mineral dari tanah yang susah dijangkau akar biasa.",
      "Yang keren, kalau ada pohon muda yang tumbuh di tempat teduh dan kurang cahaya matahari, pohon yang lebih gede dan tinggi sering ngalirin kelebihan karbon dan nutrisinya ke pohon kecil itu lewat jaringan jamur tadi. Alam punya cara kerjanya sendiri biar hutan tetep tahan banting bareng-bareng.",
    ],
  },
  {
    id: "kereta-kabut",
    title: "Kereta di Atas Kabut",
    category: "Fantasi",
    description: "Gerbong kayu tua yang lewat pas sore lagi berkabut, khusus buat yang pengen bengong.",
    readTime: "4 menit",
    cover: "⟢",
    accent: "from-purple-200/30 via-slate-700/20 to-slate-900/10",
    content: [
      "Ada cerita soal satu rel kereta tua di dataran tinggi yang nggak pernah masuk daftar rute mana pun. Keretanya cuma lewat sekitar jam setengah enam sore, pas kabut mulai turun nutupin lembah di bawahnya.",
      "Di dalem gerbongnya tenang banget. Nggak ada pengumuman stasiun berikutnya atau suara orang buru-buru nelpon urusan kerjaan. Kursinya kayu tua yang empuk, di mejanya biasanya udah tersedia gelas hangat rasa jahe atau cokelat.",
      "Penumpangnya cuma duduk nyandar ke kaca yang agak berembun, ngeliatin awan di bawah gerbong pelan-pelan berubah warna dari oranye jadi ungu gelap. Nggak ada yang nanya mau turun di mana.",
      "Konon kereta ini emang bukan buat nganter orang pindah kota. Dia cuma jalan muter pelan biar orang-orang yang kepalanya lagi penat bisa merem sebentar, lepasin capeknya, terus bangun pas langit udah ganti pagi.",
    ],
  },
  {
    id: "lentera-kunang-kunang",
    title: "Kunang-kunang yang Nggak Mau Tidur",
    category: "Fantasi",
    description: "Seekor kunang-kunang tua yang masih suka nemenin orang jalan pelan-pelan.",
    readTime: "4 menit",
    cover: "✦",
    accent: "from-amber-200/30 via-emerald-300/10 to-slate-900/10",
    content: [
      "Di pinggiran hutan pinus yang tanahnya berlumut dan agak lembap, ada cerita soal seekor kunang-kunang tua. Teman-temannya yang lain udah pada ngumpet pas angin dingin mulai datang, tapi dia masih keluyuran sendirian tiap malam.",
      "Biasanya dia nongkrong di dahan rendah dekat jalan setapak, nungguin orang-orang yang jalan kakinya pelan, atau yang ketinggalan dari rombongan di depan.",
      "Lucunya, dia nggak pernah terbang ngebut buat nunjukin jalan keluar hutan. Dia cuma ngambang kira-kira dua jengkal di depan sepatu orang itu, kasih cahaya kuning tipis yang cukup buat ngelihat batu atau akar di depan kaki.",
      "Rasanya kayak lagi ditemenin temen yang nggak banyak komentar. Nggak perlu lihat seluruh jalan sampai ujung sana, yang penting langkah di depan kaki kelihatan jelas dulu.",
    ],
  },
  {
    id: "tarian-aurora",
    title: "Kenapa Langit Kutub Bisa Bikin Aurora?",
    category: "Pengetahuan",
    description: "Pas partikel dari matahari ketemu medan magnet Bumi, jadilah lampu neon alam.",
    readTime: "3 menit",
    cover: "☄",
    accent: "from-teal-200/35 via-indigo-300/15 to-slate-900/10",
    content: [
      "Di daerah deket kutub utara atau selatan, langit malam kadang berubah jadi warna hijau neon, ungu, sampai agak merah muda yang melambai pelan kayak tirai kain. Orang-orang nyebutnya aurora.",
      "Asal-usulnya sebenernya jauh banget dari Bumi. Matahari itu nggak cuma ngirim cahaya, tapi juga sering ngelontarin badai partikel bermuatan listrik ke segala arah di luar angkasa, atau biasa disebut angin matahari.",
      "Untungnya, Bumi punya perisai medan magnet raksasa. Pas badai partikel itu nyampe dekat Bumi, medan magnet kita nangkis dan ngebelokkin partikel tadi supaya mengalir ke area kutub utara dan selatan.",
      "Di atas sana, partikel dari matahari nabrak gas oksigen dan nitrogen yang ada di atmosfer atas. Efek benturannya bikin gas itu berpendar nyala warna-warni, mirip kayak cara kerja lampu neon di jalanan. Jadi pas lihat foto aurora, sebenernya kamu lagi ngelihat pertunjukan tameng Bumi yang lagi kerja ngelindungin kita.",
    ],
  },
  {
    id: "arsitektur-mimpi",
    title: "Ngapain Sih Otak Kita Bikin Mimpi?",
    category: "Pengetahuan",
    description: "Pas badan udah tidur pules, otak malah sibuk beres-beres file memori.",
    readTime: "3 menit",
    cover: "✧",
    accent: "from-rose-200/30 via-purple-300/10 to-slate-900/10",
    content: [
      "Kadang kita bangun pagi sambil bengong, “Kok bisa-bisanya tadi malem mimpi naik motor ke sekolah lama bareng kucing yang bisa ngomong?” Kenapa sih otak kita hobi banget bikin cerita random pas kita tidur?",
      "Tiap malam saat tidur udah masuk fase lelap yang disebut REM (Rapid Eye Movement), aktivitas otak kita justru naik hampir sama aktifnya kayak pas lagi melek. Di fase inilah mimpi yang paling jelas dan berasa nyata biasanya muncul.",
      "Selama kita merem, bagian otak yang ngatur emosi dan ingatan lagi sibuk beres-beres. Mereka nyortir kejadian hari itu, mana memori yang penting buat disimpan, mana sampah pikiran yang dibuang, sambil ngeredain sisa stres atau emosi seharian.",
      "Masalahnya, bagian otak pengatur logika lagi ikut istirahat pas proses beres-beres ini jalan. Akibatnya, potongan ingatan dari masa lalu, wajah orang asing, dan kekhawatiran hari ini kecampur aduk jadi satu cerita ajaib tanpa sensor logika. Makanya mimpi sering nggak masuk akal, tapi abis bangun kepala rasanya jauh lebih enteng.",
    ],
  },
];
