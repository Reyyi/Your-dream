// Koleksi lembar pengingat santai
// Ditulis dengan POV langsung dari pembuat ruang ini (aku).
// Berisi obrolan ringan soal sains, cara kerja pikiran, dan imajinasi santai.
// Tanpa tema cinta/romantisme, tanpa tanda titik koma, dan tanpa garis panjang.

export type ReminderItem = {
  id: string;
  title: string;
  subtitle: string;
  category: "Sains Kosmik" | "Fantasi Tenang" | "Logika & Hidup" | "Alam Semesta";
  quote: string;
  readTime: string;
  paragraphs: string[];
};

export const reminders: ReminderItem[] = [
  {
    id: "ingat-1-bintang",
    title: "Cahaya Bintang yang Jalan Jutaan Tahun",
    subtitle: "Fakta random pas kamu lagi bengong ngelihatin langit malam",
    category: "Sains Kosmik",
    quote: "Cahaya bintang itu udah jalan jutaan tahun di angkasa cuma buat nyampe di matamu malam ini.",
    readTime: "2 mnt",
    paragraphs: [
      "Kalau malam ini kamu lagi iseng mendongak ke langit, ada satu hal yang sebenernya gokil banget. Cahaya dari bintang yang lagi kamu lihat itu berangkatnya bukan barusan, tapi udah jutaan tahun lalu, jauh sebelum kota ini ada.",
      "Cahaya itu jalan terus ngelewatin ruang angkasa yang gelap dan dingin, nembus debu galaksi, baru akhirnya masuk ke atmosfer bumi dan mendarat tepat di matamu detik ini.",
      "Aku cuma pengen ngingetin, di tengah hari yang mungkin rasanya ribet atau biasa aja, kita tetep bagian dari alam semesta yang seluas ini. Masalahmu hari ini tetep nyata, tapi semoga fakta kecil ini bikin kepalamu sedikit lebih lega.",
    ],
  },
  {
    id: "ingat-2-pohon",
    title: "Pohon Aja Saling Bagi di Bawah Tanah",
    subtitle: "Gimana caranya pohon di hutan diam-diam saling bantu tanpa ribut",
    category: "Alam Semesta",
    quote: "Di dasar hutan yang gelap sekalipun, nggak ada satu pohon pun yang beneran dibiarin sendirian.",
    readTime: "2 mnt",
    paragraphs: [
      "Ada satu fakta biologi yang selalu bikin aku mikir. Di bawah tanah hutan yang kelihatannya sepi, ternyata ada jaringan jamur halus yang nyambungin akar-akar pohon, bahkan yang beda jenis sekalipun.",
      "Peneliti nemuin kalau ada pohon kecil yang lagi sakit atau ketutupan daun jadi kurang cahaya matahari, pohon-pohon gede di sekitarnya diem-diem ngirimin gula sama nutrisi lewat jaringan akar itu. Nggak ada suara, nggak pake pamer.",
      "Jadi kalau malam ini kamu lagi ngerasa sendirian atau capek berjuang sendiri, inget aja cara kerja hutan tadi. Kadang kita cuma lagi capek sampai lupa kalau sebenernya masih banyak hal baik dan orang yang peduli di sekitar kita.",
    ],
  },
  {
    id: "ingat-3-otak",
    title: "Otak Juga Butuh Waktu Cuci Piring",
    subtitle: "Alasan logis kenapa tidur itu penting dan bukan buang-buang waktu",
    category: "Logika & Hidup",
    quote: "Tidur itu bukan tanda males, justru itu jadwal otak buat beres-beres biar besok nggak nge-hang.",
    readTime: "2 mnt",
    paragraphs: [
      "Secara medis, pas kita tidur pules, sel-sel otak kita itu sedikit mengerut biar cairan serebrospinal bisa ngalir di sela-selanya. Cairan ini kerjanya kayak petugas kebersihan malam yang nyapu sisa racun metabolisme selama kamu mikir seharian.",
      "Selain itu, pas kamu merem, otak juga lagi nyortir memori. Mana kejadian penting yang mau disimpen, mana pikiran nggak penting yang perlu dibuang. Jadi tidur itu sama sekali bukan buang waktu.",
      "Makanya kalau malam-malam kamu masih gatel pengen begadang mikirin kerjaan atau hal yang belum beres, coba inget ini. Otakmu butuh jam bersih-bersih biar besok pagi nggak lemot dan bisa mikir jernih lagi.",
    ],
  },
  {
    id: "ingat-4-jam-pasir",
    title: "Kamar Rahasia Tanpa Jarum Jam",
    subtitle: "Khayalan kecil pas lagi pengen kabur sebentar dari deadline",
    category: "Fantasi Tenang",
    quote: "Selalu ada ruang di kepala yang jarum jamnya berhenti, tempat semua tuntutan dunia bisa dipause dulu.",
    readTime: "3 mnt",
    paragraphs: [
      "Coba bayangin ada satu pintu kayu di pojok kamar yang cuma muncul kalau kamu lagi merem. Di baliknya ada ruangan tenang dengan jendela gede yang langsung ngelihat ke hamparan bintang.",
      "Di dalem sana ada sofa empuk, rak buku yang isinya cerita-cerita santai, dan jam pasir yang pasirnya ngambang aja di udara, nggak jatuh-jatuh. Di tempat ini nggak ada yang namanya deadline, nggak ada chat kerjaan yang harus buru-buru dibales, dan nggak ada yang nuntut kamu harus produktif terus.",
      "Aku bikin website ini sebenernya biar suasananya mirip sama kamar khayalan itu. Tarik napas pelan aja. Di sini kamu bebas kok buat sekadar rehat tanpa ngerasa bersalah.",
    ],
  },
  {
    id: "ingat-5-gravitasi",
    title: "Bumi Jatuh Terus, Tapi Malah Jadi Orbit",
    subtitle: "Kenapa rencana yang meleset kadang cuma bikin arah gerak baru",
    category: "Sains Kosmik",
    quote: "Planet itu sebenernya jatuh terus ke arah matahari, tapi kecepatannya bikin dia malah muter cantik di orbit.",
    readTime: "2 mnt",
    paragraphs: [
      "Kalau lihat hukum gravitasi, Bumi itu sebenernya terus-terusan ketarik jatuh ke arah matahari. Tapi karena Bumi juga punya laju gerak menyamping yang pas, dia nggak pernah nabrak matahari. Jatuh yang terus-terusan itu malah bikin orbit yang stabil dan aman buat kita tinggal.",
      "Kadang hidup juga mirip gitu. Ada momen pas rencana yang udah kita susun rapi tiba-tiba meleset, dan rasanya kayak lagi jatuh atau kehilangan kendali.",
      "Coba pikirin aja santai. Bisa jadi kamu nggak lagi hancur kok, cuma situasinya lagi belokin arah gerakmu ke lintasan baru yang sebelumnya nggak pernah kepikiran. Kasih waktu dulu sampai ritmenya ketemu lagi.",
    ],
  },
  {
    id: "ingat-6-debu-bintang",
    title: "Bahan Baku Badanmu Dari Ledakan Bintang",
    subtitle: "Fakta keren soal atom yang ada di tulang dan darah kita",
    category: "Sains Kosmik",
    quote: "Atom di tangan kirimu dan tangan kananmu mungkin asalnya dari dua bintang beda yang meledak miliaran tahun lalu.",
    readTime: "2 mnt",
    paragraphs: [
      "Semua unsur yang lebih berat dari hidrogen dan helium di alam semesta ini cuma bisa dibikin di satu tempat, yaitu di dalem inti bintang raksasa. Zat besi di darahmu dan kalsium di tulangmu dulunya dimasak di dalem bintang purba sebelum akhirnya nyebar lewat ledakan supernova.",
      "Artinya, badan kita ini beneran dirakit dari sisa-sisa bintang yang udah keliling alam semesta miliaran tahun. Terus sekarang kumpulan atom itu bisa ngopi, ketawa, dan baca tulisan ini di layar.",
      "Jadi kalau lagi ngerasa kecil atau nggak berarti pas hari lagi berat, inget aja asal-usul materi di tubuhmu. Kamu terbentuk dari bahan yang udah ngelewatin miliaran tahun perjalanan kosmik.",
    ],
  },
  {
    id: "ingat-7-pulau-awan",
    title: "Pulau Lumut di Atas Awan",
    subtitle: "Imajinasi ringan biar kepala nggak kerasa berat terus",
    category: "Fantasi Tenang",
    quote: "Kadang yang perlu kita lakuin cuma lepasin beban di kepala sebentar, biarin dia ngambang ringan.",
    readTime: "2 mnt",
    paragraphs: [
      "Bayangin di balik awan sore ada pulau batu apung kecil yang ngambang santai di udara. Rumputnya lumut lembut yang nyala tipis pas malam, dan anginnya sejuk nggak bikin masuk angin.",
      "Di pulau itu gravitasinya enteng banget. Semua masalah yang biasanya bikin pundak pegel berasa nggak ada bobotnya sama sekali begitu kamu taruh di tanah lumutnya.",
      "Aku sering ngebayangin tempat kayak gini kalau kepala lagi penuh banget sama urusan yang nggak kelar-kelar. Nggak ada salahnya kok ngelamun sebentar sebelum tidur biar pikiran lebih adem.",
    ],
  },
  {
    id: "ingat-8-entropi",
    title: "Hukum Fisika Bilang Hidup Emang Berantakan",
    subtitle: "Kenapa nggak apa-apa banget kalau hidupmu belum rapi semua",
    category: "Logika & Hidup",
    quote: "Alam semesta sendiri emang makin lama makin berantakan, jadi nggak usah nyalahin diri sendiri kalau belum semua hal rapi.",
    readTime: "2 mnt",
    paragraphs: [
      "Di fisika ada hukum kedua termodinamika yang bilang kalau entropi atau tingkat keacakan di alam semesta itu bakal selalu naik. Meja yang baru dirapiin besoknya pasti berantakan lagi, es batu pasti mencair, dan kopi panas pasti dingin.",
      "Artinya, hidup yang agak berantakan dan nggak sesuai jadwal itu bukan tanda kamu gagal. Emang sifat dasar dunianya aja suka ngacak. Maksa semua hal rapi dan sempurna tiap detik itu justru ngelawan hukum alam.",
      "Malam ini, berhentilah ngejar sempurna. Biarin aja beberapa hal tetep berantakan buat besok. Cukup beresin satu hal kecil di depanmu, atau langsung tidur aja dengan tenang.",
    ],
  },
];

// Alias for compatibility
export type RayvelioneLetter = ReminderItem;
export const rayvelioneLetters = reminders;
