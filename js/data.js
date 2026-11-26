/**
 * StudentCompass Database
 * Contains official admission benchmarks, quotas, tuition costs, and subject mappings
 * covering all 14 administrative regions of the Republic of Uzbekistan.
 */
const DEFAULT_UNIVERSITIES_DATABASE = [
  // ==================== 1. TOSHKENT SHAHRI ====================
  {
    id: 'ozmu',
    code: '301',
    name: "O'zbekiston Milliy Universiteti (O'zMU)",
    shortName: "O'zMU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.9',
    directionsCount: 78,
    minGrant: 154.2,
    minContract: 112.5,
    avgContractCost: '14,200,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'lang_history', 'math_geo'],
    faculties: [
      { name: "Amaliy matematika va intellektual tizimlar", grant: 168.4, contract: 128.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Axborot xavfsizligi", grant: 164.8, contract: 122.4, quotaGrant: 25, quotaContract: 75 },
      { name: "Biologiya (fan yo'nalishi)", grant: 148.0, contract: 105.0, quotaGrant: 15, quotaContract: 50 },
      { name: "Fizika va astronomiya", grant: 135.2, contract: 88.5, quotaGrant: 30, quotaContract: 40 },
      { name: "O'zbek filologiyasi va adabiyotshunoslik", grant: 158.4, contract: 116.0, quotaGrant: 25, quotaContract: 70 },
      { name: "Geodeziya, kartografiya va kadastr", grant: 144.0, contract: 100.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'tatu',
    code: '305',
    name: "Muhammad al-Xorazmiy nomidagi TATU",
    shortName: "TATU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.9',
    directionsCount: 42,
    minGrant: 162.0,
    minContract: 126.5,
    avgContractCost: '15,800,000',
    subjects: ['math_physics'],
    faculties: [
      { name: "Dasturiy injiniring (Software Engineering)", grant: 174.5, contract: 142.0, quotaGrant: 35, quotaContract: 120 },
      { name: "Sun'iy intellekt va robototexnika", grant: 171.0, contract: 138.5, quotaGrant: 20, quotaContract: 50 },
      { name: "Kiberxavfsizlik injiniringi", grant: 166.4, contract: 130.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Telekommunikatsiya texnologiyalari", grant: 149.2, contract: 115.0, quotaGrant: 40, quotaContract: 100 }
    ]
  },
  {
    id: 'tta',
    code: '308',
    name: "Toshkent Tibbiyot Akademiyasi (TTA)",
    shortName: "TTA",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 18,
    minGrant: 169.5,
    minContract: 138.0,
    avgContractCost: '19,500,000',
    subjects: ['bio_chem'],
    faculties: [
      { name: "Davolash ishi (General Medicine)", grant: 178.6, contract: 151.2, quotaGrant: 120, quotaContract: 350 },
      { name: "Pediatriya ishi", grant: 172.0, contract: 144.5, quotaGrant: 80, quotaContract: 200 },
      { name: "Stomatologiya", grant: 181.2, contract: 158.0, quotaGrant: 20, quotaContract: 110 },
      { name: "Farmatsiya", grant: 163.5, contract: 132.0, quotaGrant: 30, quotaContract: 90 }
    ]
  },
  {
    id: 'tsue',
    code: '312',
    name: "Toshkent Davlat Iqtisodiyot Universiteti (TDIU/TSUE)",
    shortName: "TDIU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 36,
    minGrant: 165.2,
    minContract: 129.0,
    avgContractCost: '16,400,000',
    subjects: ['math_foreign'],
    faculties: [
      { name: "Xalqaro moliya va audit (ACCA)", grant: 176.0, contract: 145.0, quotaGrant: 25, quotaContract: 100 },
      { name: "Bank ishi va raqamli moliya", grant: 168.5, contract: 134.2, quotaGrant: 30, quotaContract: 120 },
      { name: "Ekonometrika va ma'lumotlar tahlili", grant: 163.0, contract: 125.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'tduu',
    code: '302',
    name: "Toshkent Davlat Yuridik Universiteti (TDYU)",
    shortName: "TDYU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.9',
    directionsCount: 14,
    minGrant: 176.8,
    minContract: 148.5,
    avgContractCost: '18,900,000',
    subjects: ['history_law'],
    faculties: [
      { name: "Yurisprudensiya: Davlat-huquqiy faoliyat", grant: 181.5, contract: 154.0, quotaGrant: 40, quotaContract: 150 },
      { name: "Xalqaro huquq va inson huquqlari", grant: 184.2, contract: 159.2, quotaGrant: 15, quotaContract: 60 },
      { name: "Biznes huquqi (Cyberlaw)", grant: 175.0, contract: 146.5, quotaGrant: 20, quotaContract: 80 }
    ]
  },
  {
    id: 'inha',
    code: '901',
    name: "Toshkent shahridagi Inha Universiteti (IUT)",
    shortName: "Inha",
    region: 'Toshkent shahri',
    type: 'xalqaro',
    rating: '4.9',
    directionsCount: 8,
    minGrant: 168.0,
    minContract: 120.0,
    avgContractCost: '32,000,000',
    subjects: ['math_physics', 'math_foreign'],
    faculties: [
      { name: "Kompyuter va dasturiy muhandislik (SOCIE)", grant: 175.0, contract: 128.0, quotaGrant: 50, quotaContract: 250 },
      { name: "Logistika va xalqaro biznes (SBL)", grant: 164.0, contract: 118.0, quotaGrant: 20, quotaContract: 150 }
    ]
  },
  {
    id: 'turin',
    code: '904',
    name: "Toshkent shahridagi Turin Politexnika Universiteti (TTPU)",
    shortName: "Turin",
    region: 'Toshkent shahri',
    type: 'xalqaro',
    rating: '4.7',
    directionsCount: 12,
    minGrant: 152.0,
    minContract: 108.0,
    avgContractCost: '28,500,000',
    subjects: ['math_physics'],
    faculties: [
      { name: "Avtomobilsozlik va aerokosmik muhandislik", grant: 155.0, contract: 110.0, quotaGrant: 30, quotaContract: 120 },
      { name: "Mashinasozlik texnologiyasi", grant: 148.0, contract: 102.0, quotaGrant: 25, quotaContract: 100 }
    ]
  },
  {
    id: 'ozdjtu',
    code: '304',
    name: "O'zbekiston Davlat Jahon Tillari Universiteti (O'zDJTU)",
    shortName: "O'zDJTU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 48,
    minGrant: 164.5,
    minContract: 124.0,
    avgContractCost: '14,800,000',
    subjects: ['lang_foreign', 'history_foreign'],
    faculties: [
      { name: "Filologiya va tillarni o'qitish (Ingliz tili)", grant: 172.5, contract: 138.0, quotaGrant: 45, quotaContract: 220 },
      { name: "Tarjima nazariyasi va amaliyoti (Sinxron tarjima)", grant: 168.0, contract: 132.5, quotaGrant: 25, quotaContract: 100 },
      { name: "Roman-german filologiyasi (Nemis, Fransuz)", grant: 154.0, contract: 112.0, quotaGrant: 20, quotaContract: 80 }
    ]
  },
  {
    id: 'tdshu',
    code: '307',
    name: "Toshkent Davlat Sharqshunoslik Universiteti (TDShU)",
    shortName: "TDShU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 26,
    minGrant: 166.0,
    minContract: 128.5,
    avgContractCost: '15,200,000',
    subjects: ['history_foreign', 'lang_foreign'],
    faculties: [
      { name: "Xalqaro munosabatlar va jahon siyosati", grant: 176.8, contract: 144.0, quotaGrant: 15, quotaContract: 70 },
      { name: "Sharq tillari (Arab, Xitoy, Koreys, Yapon tili)", grant: 169.5, contract: 135.0, quotaGrant: 30, quotaContract: 120 },
      { name: "Xalqaro turizm va mintaqashunoslik", grant: 158.0, contract: 121.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'taqu',
    code: '310',
    name: "Toshkent Arxitektura-Qurilish Universiteti (TAQU)",
    shortName: "TAQU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 35,
    minGrant: 146.0,
    minContract: 104.0,
    avgContractCost: '14,600,000',
    subjects: ['math_physics', 'creative_arts'],
    faculties: [
      { name: "Bino va inshootlar arxitekturasi", grant: 158.0, contract: 118.0, quotaGrant: 30, quotaContract: 110 },
      { name: "Shaharsozlik va landshaft dizayni", grant: 151.0, contract: 110.0, quotaGrant: 20, quotaContract: 70 },
      { name: "Qurilish muhandisligi va geoinformatika", grant: 142.5, contract: 98.0, quotaGrant: 35, quotaContract: 120 }
    ]
  },
  {
    id: 'ozjoku',
    code: '344',
    name: "O'zbekiston Jurnalistika va Ommaviy Kommunikatsiyalar Universiteti (O'zJOKU)",
    shortName: "O'zJOKU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 22,
    minGrant: 158.5,
    minContract: 118.0,
    avgContractCost: '15,600,000',
    subjects: ['lang_history', 'creative_arts'],
    faculties: [
      { name: "Xalqaro jurnalistika va jamoatchilik bilan aloqalar (PR)", grant: 169.0, contract: 132.0, quotaGrant: 20, quotaContract: 80 },
      { name: "Teleradiodasturlar boshlovchiligi va muharrirligi", grant: 162.0, contract: 124.0, quotaGrant: 15, quotaContract: 60 },
      { name: "Raqamli media va fotojurnalistika", grant: 154.0, contract: 114.0, quotaGrant: 15, quotaContract: 50 }
    ]
  },
  {
    id: 'tkti',
    code: '309',
    name: "Toshkent Kimyo-Texnologiya Instituti (TKTI)",
    shortName: "TKTI",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 38,
    minGrant: 138.0,
    minContract: 96.0,
    avgContractCost: '13,200,000',
    subjects: ['chem_physics', 'math_physics'],
    faculties: [
      { name: "Neft va gazni qayta ishlash kimyoviy texnologiyasi", grant: 149.0, contract: 108.0, quotaGrant: 30, quotaContract: 90 },
      { name: "Noorganik va polimer moddalar texnologiyasi", grant: 139.0, contract: 98.0, quotaGrant: 25, quotaContract: 75 },
      { name: "Biotexnologiya va oziq-ovqat xavfsizligi", grant: 144.0, contract: 102.0, quotaGrant: 20, quotaContract: 70 }
    ]
  },
  {
    id: 'tdpu',
    code: '303',
    name: "Nizomiy nomidagi Toshkent Davlat Pedagogika Universiteti (TDPU)",
    shortName: "TDPU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 56,
    minGrant: 144.0,
    minContract: 106.0,
    avgContractCost: '12,500,000',
    subjects: ['pedagogy_math', 'pedagogy_lang', 'lang_history', 'bio_lang'],
    faculties: [
      { name: "Boshlang'ich ta'lim pedagogikasi va metodikasi", grant: 158.0, contract: 122.0, quotaGrant: 40, quotaContract: 180 },
      { name: "Matematika va informatika o'qitish metodikasi", grant: 148.5, contract: 110.0, quotaGrant: 30, quotaContract: 120 },
      { name: "O'zbek tili va adabiyoti o'qitish metodikasi", grant: 154.0, contract: 118.0, quotaGrant: 30, quotaContract: 130 },
      { name: "Maktabgacha ta'lim pedagogikasi", grant: 138.0, contract: 98.0, quotaGrant: 35, quotaContract: 140 }
    ]
  },
  {
    id: 'mrdi',
    code: '338',
    name: "Kamoliddin Behzod nomidagi Milliy Rassomlik va Dizayn Instituti (MRDI)",
    shortName: "MRDI",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 16,
    minGrant: 148.0,
    minContract: 112.0,
    avgContractCost: '14,900,000',
    subjects: ['creative_arts'],
    faculties: [
      { name: "Grafik dizayn va kompyuter grafikasi", grant: 162.0, contract: 126.0, quotaGrant: 15, quotaContract: 60 },
      { name: "Interyer va muhit dizayni", grant: 155.0, contract: 118.0, quotaGrant: 15, quotaContract: 50 },
      { name: "Dastgohli rangtasvir va haykaltaroshlik", grant: 142.0, contract: 104.0, quotaGrant: 20, quotaContract: 40 }
    ]
  },
  {
    id: 'sport',
    code: '339',
    name: "O'zbekiston Davlat Jismoniy Tarbiya va Sport Universiteti (O'zDJTSU)",
    shortName: "Sport Univ.",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 24,
    minGrant: 136.0,
    minContract: 96.0,
    avgContractCost: '12,800,000',
    subjects: ['creative_arts'],
    faculties: [
      { name: "Sport faoliyati (Futbol, Boks, Dzyudo, Gimnastika)", grant: 146.0, contract: 108.0, quotaGrant: 50, quotaContract: 200 },
      { name: "Jismoniy tarbiya nazariyasi va metodikasi", grant: 139.0, contract: 98.0, quotaGrant: 30, quotaContract: 120 },
      { name: "Sport menejmenti va marketingi", grant: 144.0, contract: 105.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'jidu',
    code: '307',
    name: "Jahon Iqtisodiyoti va Diplomatiya Universiteti (JIDU/UWED)",
    shortName: "JIDU",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.9',
    directionsCount: 16,
    minGrant: 178.5,
    minContract: 146.0,
    avgContractCost: '22,400,000',
    subjects: ['history_foreign', 'math_foreign', 'history_law'],
    faculties: [
      { name: "Xalqaro munosabatlar va jahon siyosati", grant: 184.8, contract: 158.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Xalqaro iqtisodiyot va biznes", grant: 179.2, contract: 149.5, quotaGrant: 30, quotaContract: 100 },
      { name: "Xalqaro ommaviy va xususiy huquq", grant: 182.0, contract: 154.2, quotaGrant: 20, quotaContract: 70 }
    ]
  },
  {
    id: 'ozdsmi',
    code: '323',
    name: "O'zbekiston Davlat San'at va Madaniyat Instituti (O'zDSMI)",
    shortName: "O'zDSMI",
    region: 'Toshkent shahri',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 22,
    minGrant: 142.0,
    minContract: 96.5,
    avgContractCost: '14,800,000',
    subjects: ['creative_arts', 'lang_history'],
    faculties: [
      { name: "Aktyorlik san'ati (Drama va kino)", grant: 156.4, contract: 108.0, quotaGrant: 15, quotaContract: 60 },
      { name: "Rejissyorlik (Kino va televideniye)", grant: 152.0, contract: 104.5, quotaGrant: 15, quotaContract: 50 },
      { name: "Ovoz rejissyorligi va operatorlik", grant: 144.5, contract: 98.0, quotaGrant: 20, quotaContract: 55 }
    ]
  },

  // ==================== 2. TOSHKENT VILOYATI ====================
  {
    id: 'tdau',
    code: '314',
    name: "Toshkent Davlat Agrar Universiteti (TDAU)",
    shortName: "TDAU",
    region: 'Toshkent viloyati',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 45,
    minGrant: 132.5,
    minContract: 92.0,
    avgContractCost: '11,800,000',
    subjects: ['bio_chem', 'math_physics', 'bio_lang'],
    faculties: [
      { name: "Agrobiologiya va biotexnologiya", grant: 139.0, contract: 95.0, quotaGrant: 35, quotaContract: 90 },
      { name: "Qishloq xo'jaligini mexanizatsiyalash", grant: 128.0, contract: 88.0, quotaGrant: 25, quotaContract: 70 },
      { name: "Agronomiya va o'simliklarni himoya qilish", grant: 134.0, contract: 90.0, quotaGrant: 30, quotaContract: 80 }
    ]
  },
  {
    id: 'chdpu',
    code: '328',
    name: "Chirchiq Davlat Pedagogika Universiteti (ChDPU)",
    shortName: "ChDPU",
    region: 'Toshkent viloyati',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 38,
    minGrant: 142.0,
    minContract: 101.5,
    avgContractCost: '11,200,000',
    subjects: ['lang_foreign', 'math_physics', 'bio_chem', 'pedagogy_math', 'pedagogy_lang'],
    faculties: [
      { name: "Matematika va informatika o'qitish metodikasi", grant: 146.0, contract: 104.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Xorijiy til va adabiyoti (Ingliz tili)", grant: 156.0, contract: 118.0, quotaGrant: 15, quotaContract: 70 },
      { name: "Boshlang'ich ta'lim pedagogikasi", grant: 148.0, contract: 108.0, quotaGrant: 25, quotaContract: 80 }
    ]
  },

  // ==================== 3. SAMARQAND VILOYATI ====================
  {
    id: 'samdu',
    code: '315',
    name: "Sharof Rashidov nomidagi Samarqand Davlat Universiteti (SamDU)",
    shortName: "SamDU",
    region: 'Samarqand',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 68,
    minGrant: 148.0,
    minContract: 105.0,
    avgContractCost: '13,500,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'math_geo', 'lang_history', 'history_foreign'],
    faculties: [
      { name: "Amaliy matematika va kompyuter ilmlari", grant: 160.0, contract: 118.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Tarix (Sharq davlatlari tarixi)", grant: 152.0, contract: 112.0, quotaGrant: 15, quotaContract: 45 },
      { name: "Kimyo (Noorganik sintez)", grant: 142.5, contract: 98.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'samdtu',
    code: '318',
    name: "Samarqand Davlat Tibbiyot Universiteti (SamDTU)",
    shortName: "SamDTU",
    region: 'Samarqand',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 22,
    minGrant: 168.0,
    minContract: 136.5,
    avgContractCost: '18,800,000',
    subjects: ['bio_chem'],
    faculties: [
      { name: "Davolash ishi", grant: 175.2, contract: 148.0, quotaGrant: 90, quotaContract: 280 },
      { name: "Stomatologiya", grant: 179.0, contract: 154.0, quotaGrant: 15, quotaContract: 90 }
    ]
  },
  {
    id: 'samdchti',
    code: '319',
    name: "Samarqand Davlat Chet Tillar Instituti (SamDChTI)",
    shortName: "SamDChTI",
    region: 'Samarqand',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 28,
    minGrant: 161.0,
    minContract: 122.0,
    avgContractCost: '14,200,000',
    subjects: ['lang_foreign', 'history_foreign'],
    faculties: [
      { name: "Ingliz tili va tarjimashunoslik", grant: 168.0, contract: 130.0, quotaGrant: 30, quotaContract: 120 },
      { name: "Gid-tarjimonlik va xalqaro turizm", grant: 158.0, contract: 118.0, quotaGrant: 20, quotaContract: 70 },
      { name: "Nemis va koreys tillari filologiyasi", grant: 152.0, contract: 110.0, quotaGrant: 15, quotaContract: 60 }
    ]
  },
  {
    id: 'samdaqi',
    code: '333',
    name: "Samarqand Davlat Arxitektura-Qurilish Universiteti (SamDAQU)",
    shortName: "SamDAQU",
    region: 'Samarqand',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 28,
    minGrant: 144.0,
    minContract: 98.0,
    avgContractCost: '13,200,000',
    subjects: ['creative_arts', 'math_physics'],
    faculties: [
      { name: "Arxitektura va bino loyihalash", grant: 154.0, contract: 108.5, quotaGrant: 25, quotaContract: 90 },
      { name: "Dizayn (Interyer va landshaft)", grant: 146.5, contract: 100.0, quotaGrant: 20, quotaContract: 80 },
      { name: "Bino va inshootlar qurilishi", grant: 138.0, contract: 94.0, quotaGrant: 35, quotaContract: 120 }
    ]
  },

  // ==================== 4. FARG'ONA VILOYATI ====================
  {
    id: 'fardu',
    code: '320',
    name: "Farg'ona Davlat Universiteti (FarDU)",
    shortName: "FarDU",
    region: "Farg'ona",
    type: 'davlat',
    rating: '4.7',
    directionsCount: 58,
    minGrant: 140.0,
    minContract: 98.0,
    avgContractCost: '12,800,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'math_foreign', 'history_law', 'lang_history', 'math_geo'],
    faculties: [
      { name: "Axborot tizimlari va texnologiyalari", grant: 152.0, contract: 110.0, quotaGrant: 20, quotaContract: 65 },
      { name: "Ingliz tili va adabiyoti", grant: 162.0, contract: 124.0, quotaGrant: 15, quotaContract: 85 }
    ]
  },
  {
    id: 'farpi',
    code: '322',
    name: "Farg'ona Politexnika Instituti (FarPI)",
    shortName: "FarPI",
    region: "Farg'ona",
    type: 'davlat',
    rating: '4.6',
    directionsCount: 34,
    minGrant: 134.0,
    minContract: 92.5,
    avgContractCost: '12,200,000',
    subjects: ['math_physics', 'chem_physics'],
    faculties: [
      { name: "Energetika va elektrotexnika", grant: 138.0, contract: 96.0, quotaGrant: 30, quotaContract: 90 },
      { name: "Neft va gazni qayta ishlash texnologiyasi", grant: 144.0, contract: 104.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },

  // ==================== 5. ANDIJON VILOYATI ====================
  {
    id: 'adu',
    code: '325',
    name: "Zahiriddin Muhammad Bobur nomidagi Andijon Davlat Universiteti (ADU)",
    shortName: "ADU",
    region: 'Andijon',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 52,
    minGrant: 142.5,
    minContract: 100.0,
    avgContractCost: '12,600,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'lang_history'],
    faculties: [
      { name: "Dasturiy injiniring", grant: 158.0, contract: 116.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Biologiya", grant: 141.0, contract: 98.0, quotaGrant: 15, quotaContract: 50 }
    ]
  },
  {
    id: 'adti',
    code: '326',
    name: "Andijon Davlat Tibbiyot Instituti (ADTI)",
    shortName: "ADTI",
    region: 'Andijon',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 16,
    minGrant: 167.0,
    minContract: 135.0,
    avgContractCost: '18,500,000',
    subjects: ['bio_chem'],
    faculties: [
      { name: "Davolash ishi", grant: 174.0, contract: 146.0, quotaGrant: 80, quotaContract: 250 },
      { name: "Pediatriya ishi", grant: 169.0, contract: 138.0, quotaGrant: 60, quotaContract: 180 }
    ]
  },
  {
    id: 'andmi',
    code: '327',
    name: "Andijon Mashinasozlik Instituti (AndMI)",
    shortName: "AndMI",
    region: 'Andijon',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 28,
    minGrant: 132.0,
    minContract: 90.0,
    avgContractCost: '12,000,000',
    subjects: ['math_physics'],
    faculties: [
      { name: "Avtomobilsozlik va traktorsozlik", grant: 140.0, contract: 98.0, quotaGrant: 30, quotaContract: 100 },
      { name: "Mexatronika va robototexnika", grant: 145.0, contract: 105.0, quotaGrant: 20, quotaContract: 50 }
    ]
  },

  // ==================== 6. NAMANGAN VILOYATI ====================
  {
    id: 'namdu',
    code: '330',
    name: "Namangan Davlat Universiteti (NamDU)",
    shortName: "NamDU",
    region: 'Namangan',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 48,
    minGrant: 139.5,
    minContract: 97.0,
    avgContractCost: '12,400,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'math_foreign', 'history_law', 'lang_history'],
    faculties: [
      { name: "Amaliy matematika", grant: 148.0, contract: 104.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Ingliz tili filologiyasi", grant: 159.0, contract: 120.0, quotaGrant: 15, quotaContract: 75 }
    ]
  },
  {
    id: 'nammqi',
    code: '332',
    name: "Namangan Muhandislik-Qurilish Instituti (NamMQI)",
    shortName: "NamMQI",
    region: 'Namangan',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 30,
    minGrant: 129.0,
    minContract: 88.0,
    avgContractCost: '11,900,000',
    subjects: ['math_physics', 'chem_physics'],
    faculties: [
      { name: "Bino va inshootlar qurilishi", grant: 135.0, contract: 92.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Transport vositalari muhandisligi", grant: 130.0, contract: 89.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },

  // ==================== 7. BUXORO VILOYATI ====================
  {
    id: 'buxdu',
    code: '324',
    name: "Buxoro Davlat Universiteti (BuxDU)",
    shortName: "BuxDU",
    region: 'Buxoro',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 54,
    minGrant: 142.0,
    minContract: 98.0,
    avgContractCost: '12,800,000',
    subjects: ['math_physics', 'bio_chem', 'history_law', 'lang_foreign', 'math_foreign', 'lang_history', 'history_foreign', 'bio_lang'],
    faculties: [
      { name: "Tarix va arxeologiya", grant: 150.0, contract: 110.0, quotaGrant: 15, quotaContract: 45 },
      { name: "Turizm va xalqaro mehmondo'stlik", grant: 144.0, contract: 105.0, quotaGrant: 20, quotaContract: 70 }
    ]
  },
  {
    id: 'bdti',
    code: '335',
    name: "Abu Ali ibn Sino nomidagi Buxoro Davlat Tibbiyot Instituti (BDTI)",
    shortName: "BDTI",
    region: 'Buxoro',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 16,
    minGrant: 166.5,
    minContract: 134.0,
    avgContractCost: '18,400,000',
    subjects: ['bio_chem'],
    faculties: [
      { name: "Davolash ishi", grant: 173.5, contract: 145.0, quotaGrant: 70, quotaContract: 220 },
      { name: "Stomatologiya", grant: 177.0, contract: 151.0, quotaGrant: 15, quotaContract: 75 }
    ]
  },

  // ==================== 8. NAVOIY VILOYATI ====================
  {
    id: 'ndktu',
    code: '338',
    name: "Navoiy Davlat Konchilik va Texnologiyalar Universiteti (NDKTU)",
    shortName: "NDKTU",
    region: 'Navoiy',
    type: 'davlat',
    rating: '4.8',
    directionsCount: 36,
    minGrant: 146.0,
    minContract: 106.0,
    avgContractCost: '13,900,000',
    subjects: ['math_physics', 'chem_physics'],
    faculties: [
      { name: "Foydali qazilma konlarini qazish (Konchilik ishi)", grant: 155.0, contract: 115.0, quotaGrant: 35, quotaContract: 120 },
      { name: "Metallurgiya va metallga ishlov berish", grant: 148.0, contract: 108.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Noyob va radioaktiv metallar kimyoviy texnologiyasi", grant: 152.0, contract: 110.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },
  {
    id: 'ndpi',
    code: '340',
    name: "Navoiy Davlat Pedagogika Instituti (NDPI)",
    shortName: "NDPI",
    region: 'Navoiy',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 32,
    minGrant: 136.0,
    minContract: 94.0,
    avgContractCost: '11,500,000',
    subjects: ['lang_foreign', 'math_physics', 'pedagogy_math', 'pedagogy_lang', 'lang_history'],
    faculties: [
      { name: "O'zbek tili va adabiyoti", grant: 144.0, contract: 102.0, quotaGrant: 15, quotaContract: 50 },
      { name: "Fizika o'qitish metodikasi", grant: 128.0, contract: 86.0, quotaGrant: 20, quotaContract: 40 }
    ]
  },

  // ==================== 9. QASHQADARYO VILOYATI ====================
  {
    id: 'qardu',
    code: '342',
    name: "Qarshi Davlat Universiteti (QarDU)",
    shortName: "QarDU",
    region: 'Qashqadaryo',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 56,
    minGrant: 138.5,
    minContract: 96.0,
    avgContractCost: '12,500,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'math_geo', 'lang_history'],
    faculties: [
      { name: "Amaliy matematika va informatika", grant: 149.0, contract: 106.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Kimyo", grant: 138.0, contract: 94.0, quotaGrant: 15, quotaContract: 45 }
    ]
  },
  {
    id: 'qmii',
    code: '344',
    name: "Qarshi Muhandislik-Iqtisodiyot Instituti (QMII)",
    shortName: "QMII",
    region: 'Qashqadaryo',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 38,
    minGrant: 136.0,
    minContract: 93.0,
    avgContractCost: '12,700,000',
    subjects: ['math_physics', 'math_foreign', 'chem_physics'],
    faculties: [
      { name: "Neft va gaz konlarini ishga tushirish", grant: 151.0, contract: 112.0, quotaGrant: 30, quotaContract: 100 },
      { name: "Buxgalteriya hisobi va audit", grant: 145.0, contract: 105.0, quotaGrant: 20, quotaContract: 70 }
    ]
  },

  // ==================== 10. SURXONDARYO VILOYATI ====================
  {
    id: 'terdu',
    code: '346',
    name: "Termiz Davlat Universiteti (TerDU)",
    shortName: "TerDU",
    region: 'Surxondaryo',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 54,
    minGrant: 137.0,
    minContract: 95.0,
    avgContractCost: '12,400,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'lang_history', 'bio_lang'],
    faculties: [
      { name: "Tarix (Janubiy O'zbekiston tarixi)", grant: 147.0, contract: 104.0, quotaGrant: 15, quotaContract: 50 },
      { name: "Axborot xavfsizligi", grant: 149.0, contract: 107.0, quotaGrant: 20, quotaContract: 55 }
    ]
  },
  {
    id: 'tmti',
    code: '348',
    name: "Termiz Muhandislik-Texnologiya Instituti (TMTI)",
    shortName: "TMTI",
    region: 'Surxondaryo',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 26,
    minGrant: 128.5,
    minContract: 87.0,
    avgContractCost: '11,800,000',
    subjects: ['math_physics'],
    faculties: [
      { name: "Texnologik mashinalar va jihozlar", grant: 132.0, contract: 90.0, quotaGrant: 25, quotaContract: 70 },
      { name: "Qurilish materiallari texnologiyasi", grant: 127.0, contract: 85.0, quotaGrant: 20, quotaContract: 50 }
    ]
  },

  // ==================== 11. XORAZM VILOYATI ====================
  {
    id: 'urdu',
    code: '350',
    name: "Urganch Davlat Universiteti (UrDU)",
    shortName: "UrDU",
    region: 'Xorazm',
    type: 'davlat',
    rating: '4.7',
    directionsCount: 58,
    minGrant: 141.5,
    minContract: 98.5,
    avgContractCost: '12,700,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'math_geo', 'lang_history'],
    faculties: [
      { name: "Matematik modellashtirish", grant: 154.0, contract: 111.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Xorijiy til va adabiyoti (Nemis, Fransuz)", grant: 149.0, contract: 108.0, quotaGrant: 15, quotaContract: 50 }
    ]
  },
  {
    id: 'udpi',
    code: '352',
    name: "Urganch Davlat Pedagogika Instituti (UDPI)",
    shortName: "UDPI",
    region: 'Xorazm',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 28,
    minGrant: 135.0,
    minContract: 93.0,
    avgContractCost: '11,400,000',
    subjects: ['lang_foreign', 'bio_chem', 'pedagogy_math', 'pedagogy_lang'],
    faculties: [
      { name: "Boshlang'ich ta'lim", grant: 143.0, contract: 101.0, quotaGrant: 25, quotaContract: 80 },
      { name: "Pedagogika va psixologiya", grant: 139.0, contract: 96.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },

  // ==================== 12. JIZZAX VILOYATI ====================
  {
    id: 'jdpu',
    code: '355',
    name: "Abdulla Qodiriy nomidagi Jizzax Davlat Pedagogika Universiteti (JDPU)",
    shortName: "JDPU",
    region: 'Jizzax',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 46,
    minGrant: 137.0,
    minContract: 95.0,
    avgContractCost: '12,100,000',
    subjects: ['lang_foreign', 'math_physics', 'bio_chem', 'pedagogy_math', 'pedagogy_lang'],
    faculties: [
      { name: "Informatika va axborot texnologiyalari", grant: 147.0, contract: 105.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Maxsus pedagogika (Logopediya)", grant: 141.0, contract: 98.0, quotaGrant: 15, quotaContract: 50 }
    ]
  },
  {
    id: 'jizpi',
    code: '357',
    name: "Jizzax Politexnika Instituti (JizPI)",
    shortName: "JizPI",
    region: 'Jizzax',
    type: 'davlat',
    rating: '4.5',
    directionsCount: 30,
    minGrant: 130.0,
    minContract: 89.0,
    avgContractCost: '11,800,000',
    subjects: ['math_physics'],
    faculties: [
      { name: "Avtomobil yo'llari va aerodromlar qurilishi", grant: 136.0, contract: 93.0, quotaGrant: 25, quotaContract: 75 },
      { name: "Elektr energetikasi", grant: 133.0, contract: 90.0, quotaGrant: 20, quotaContract: 60 }
    ]
  },

  // ==================== 13. SIRDARYO VILOYATI ====================
  {
    id: 'guldu',
    code: '360',
    name: "Guliston Davlat Universiteti (GulDU)",
    shortName: "GulDU",
    region: 'Sirdaryo',
    type: 'davlat',
    rating: '4.6',
    directionsCount: 44,
    minGrant: 136.5,
    minContract: 94.0,
    avgContractCost: '12,000,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'lang_history', 'pedagogy_math', 'pedagogy_lang'],
    faculties: [
      { name: "Iqtisodiyot (tarmoqlar va sohalar bo'yicha)", grant: 148.0, contract: 108.0, quotaGrant: 15, quotaContract: 50 },
      { name: "Ekologiya va atrof-muhit muhofazasi", grant: 131.0, contract: 89.0, quotaGrant: 20, quotaContract: 40 }
    ]
  },

  // ==================== 14. QORAQALPOG'ISTON RESPUBLIKASI ====================
  {
    id: 'qdu',
    code: '365',
    name: "Berdaq nomidagi Qoraqalpoq Davlat Universiteti (QDU)",
    shortName: "QDU",
    region: "Qoraqalpog'iston",
    type: 'davlat',
    rating: '4.7',
    directionsCount: 62,
    minGrant: 138.0,
    minContract: 95.0,
    avgContractCost: '12,300,000',
    subjects: ['math_physics', 'bio_chem', 'lang_foreign', 'history_law', 'math_foreign', 'lang_history', 'math_geo', 'bio_lang'],
    faculties: [
      { name: "Dasturiy injiniring", grant: 153.0, contract: 109.0, quotaGrant: 25, quotaContract: 70 },
      { name: "Qoraqalpoq tili va adabiyoti", grant: 142.0, contract: 98.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Geografiya va gidrologiya (Orolbo'yi)", grant: 133.0, contract: 89.0, quotaGrant: 20, quotaContract: 50 }
    ]
  },
  {
    id: 'nukus_dpi',
    code: '368',
    name: "Ajiniyoz nomidagi Nukus Davlat Pedagogika Instituti (NDPI)",
    shortName: "NDPI Nukus",
    region: "Qoraqalpog'iston",
    type: 'davlat',
    rating: '4.6',
    directionsCount: 36,
    minGrant: 134.0,
    minContract: 91.5,
    avgContractCost: '11,400,000',
    subjects: ['lang_foreign', 'math_physics', 'pedagogy_math', 'pedagogy_lang'],
    faculties: [
      { name: "Matematika va informatika", grant: 141.0, contract: 97.0, quotaGrant: 20, quotaContract: 60 },
      { name: "Ingliz tili va adabiyoti", grant: 152.0, contract: 114.0, quotaGrant: 15, quotaContract: 70 }
    ]
  }
];

// Dynamic Database initialization with LocalStorage override
let UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;
try {
  if (typeof localStorage !== 'undefined') {
    const localSaved = localStorage.getItem('student_compass_univs');
    if (localSaved) {
      const parsed = JSON.parse(localSaved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        UNIVERSITIES_DATABASE = parsed;
      }
    }
  }
} catch (e) {
  console.warn('LocalStorage load error in data.js:', e);
}

// Make accessible to window object
if (typeof window !== 'undefined') {
  window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;

  window.saveUniversitiesDatabase = function (newData) {
    UNIVERSITIES_DATABASE = newData;
    window.UNIVERSITIES_DATABASE = newData;
    try {
      localStorage.setItem('student_compass_univs', JSON.stringify(newData));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
    // Dispatch custom event for real-time reactivity
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: newData }));
  };

  window.resetUniversitiesDatabase = function () {
    try {
      localStorage.removeItem('student_compass_univs');
    } catch (err) { }
    UNIVERSITIES_DATABASE = JSON.parse(JSON.stringify(DEFAULT_UNIVERSITIES_DATABASE));
    window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: UNIVERSITIES_DATABASE }));
  };
}
