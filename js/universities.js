/**
 * StudentCompass — Official Universities Database (2025/2026 O'quv yili)
 * O'zbekiston Respublikasi Oliy ta'lim muassasalari, rasmiy qabul kvotalari,
 * grant/kontrakt o'tish ballari, fanlar majmuasi, to'lov-kontrakt miqdorlari
 * va Masofaviy ta'lim (Distance Learning) parametrlari.
 *
 * Har bir OTM obyektida to'liq xususiyatlar:
 * id, code, name, shortName, region, type (Davlat OTM / Xalqaro filial / Nodavlat),
 * direction (yo'nalish), subjects (fanlar majmuasi), grantScore, contractScore,
 * grantQuota, contractQuota, contractPrice, minGrant, minContract, avgContractCost,
 * studyModes (kunduzgi, masofaviy, sirtqi, kechki), distanceAvailable, distanceScore,
 * distanceCost, distanceQuota, distanceDirections, faculties.
 */

var UNIVERSITIES_RAW_DATA = [
  {
    "id": "ozmu",
    "code": "301",
    "name": "O'zbekiston Milliy Universiteti (O'zMU)",
    "shortName": "O'zMU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Amaliy matematika va intellektual tizimlar",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "math_geo",
      "math_foreign"
    ],
    "grantScore": 154.2,
    "contractScore": 112.5,
    "grantQuota": 155,
    "contractQuota": 400,
    "contractPrice": "14,200,000 so'm",
    "minGrant": 154.2,
    "minContract": 112.5,
    "avgContractCost": "14,200,000 so'm",
    "rating": "4.9",
    "directionsCount": 78,
    "faculties": [
      {
        "name": "Amaliy matematika va intellektual tizimlar",
        "grant": 168.4,
        "contract": 128,
        "quotaGrant": 25,
        "quotaContract": 75
      },
      {
        "name": "Axborot xavfsizligi va kriptografiya",
        "grant": 164.8,
        "contract": 122.4,
        "quotaGrant": 30,
        "quotaContract": 80
      },
      {
        "name": "Biologiya (fundamental va biotexnologiya)",
        "grant": 148,
        "contract": 105,
        "quotaGrant": 20,
        "quotaContract": 60
      },
      {
        "name": "Fizika va yarimo'tkazgichlar elektronikasi",
        "grant": 135.2,
        "contract": 88.5,
        "quotaGrant": 35,
        "quotaContract": 50
      },
      {
        "name": "O'zbek filologiyasi va adabiyotshunoslik",
        "grant": 158.4,
        "contract": 116,
        "quotaGrant": 25,
        "quotaContract": 70
      },
      {
        "name": "Geodeziya, kartografiya va aerokosmik monitoring",
        "grant": 144,
        "contract": 100,
        "quotaGrant": 20,
        "quotaContract": 65
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 84.5,
    "distanceCost": "8,200,000 so'm",
    "distanceQuota": 220,
    "distanceDirections": [
      "Amaliy matematika (Masofaviy)",
      "Iqtisodiyot (Masofaviy)",
      "Axborot tizimlari (Masofaviy)"
    ]
  },
  {
    "id": "tatu",
    "code": "305",
    "name": "Muhammad al-Xorazmiy nomidagi TATU",
    "shortName": "TATU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Dasturiy injiniring va IT-menejment",
    "subjects": [
      "math_physics",
      "math_foreign"
    ],
    "grantScore": 162,
    "contractScore": 126.5,
    "grantQuota": 150,
    "contractQuota": 420,
    "contractPrice": "15,800,000 so'm",
    "minGrant": 162,
    "minContract": 126.5,
    "avgContractCost": "15,800,000 so'm",
    "rating": "4.9",
    "directionsCount": 42,
    "faculties": [
      {
        "name": "Dasturiy injiniring (Software Engineering)",
        "grant": 174.5,
        "contract": 142,
        "quotaGrant": 45,
        "quotaContract": 150
      },
      {
        "name": "Sun'iy intellekt va mashinali o'rganish",
        "grant": 171,
        "contract": 138.5,
        "quotaGrant": 25,
        "quotaContract": 60
      },
      {
        "name": "Kiberxavfsizlik injiniringi",
        "grant": 166.4,
        "contract": 130,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Telekommunikatsiya va mobil aloqa texnologiyalari",
        "grant": 149.2,
        "contract": 115,
        "quotaGrant": 50,
        "quotaContract": 120
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 82,
    "distanceCost": "7,500,000 so'm",
    "distanceQuota": 300,
    "distanceDirections": [
      "Dasturiy injiniring (Masofaviy)",
      "Kompyuter injiniringi (Masofaviy)",
      "AKT sohasida iqtisodiyot (Masofaviy)"
    ]
  },
  {
    "id": "tdtu",
    "code": "303",
    "name": "Islom Karimov nomidagi Toshkent Davlat Texnika Universiteti (TDTU)",
    "shortName": "TDTU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Mashinasozlik va energetika muhandisligi",
    "subjects": [
      "math_physics",
      "chem_physics"
    ],
    "grantScore": 141.5,
    "contractScore": 98,
    "grantQuota": 135,
    "contractQuota": 415,
    "contractPrice": "13,500,000 so'm",
    "minGrant": 141.5,
    "minContract": 98,
    "avgContractCost": "13,500,000 so'm",
    "rating": "4.8",
    "directionsCount": 65,
    "faculties": [
      {
        "name": "Energetika muhandisligi va qayta tiklanuvchi energiya",
        "grant": 152,
        "contract": 108.5,
        "quotaGrant": 40,
        "quotaContract": 130
      },
      {
        "name": "Mashinasozlik va robototexnika majmualari",
        "grant": 146.5,
        "contract": 102,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Elektronika va asbobsozlik",
        "grant": 144,
        "contract": 99.5,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Metallurgiya va materialshunoslik",
        "grant": 138,
        "contract": 92,
        "quotaGrant": 30,
        "quotaContract": 85
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 75,
    "distanceCost": "7,800,000 so'm",
    "distanceQuota": 200,
    "distanceDirections": [
      "Muhandislik kommunikatsiyalari (Masofaviy)",
      "Texnologik mashinalar (Masofaviy)"
    ]
  },
  {
    "id": "tdyu",
    "code": "302",
    "name": "Toshkent Davlat Yuridik Universiteti (TDYU)",
    "shortName": "TDYU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Yurisprudensiya (Davlat va huquq)",
    "subjects": [
      "history_law",
      "history_foreign"
    ],
    "grantScore": 176.8,
    "contractScore": 148.5,
    "grantQuota": 120,
    "contractQuota": 430,
    "contractPrice": "18,900,000 so'm",
    "minGrant": 176.8,
    "minContract": 148.5,
    "avgContractCost": "18,900,000 so'm",
    "rating": "4.9",
    "directionsCount": 16,
    "faculties": [
      {
        "name": "Yurisprudensiya: Davlat-huquqiy faoliyat",
        "grant": 181.5,
        "contract": 154,
        "quotaGrant": 45,
        "quotaContract": 160
      },
      {
        "name": "Xalqaro huquq va inson huquqlari",
        "grant": 184.2,
        "contract": 159.2,
        "quotaGrant": 20,
        "quotaContract": 70
      },
      {
        "name": "Biznes huquqi (Cyberlaw & Raqamli huquq)",
        "grant": 175,
        "contract": 146.5,
        "quotaGrant": 25,
        "quotaContract": 90
      },
      {
        "name": "Jinoiy odil sudlov va tergov faoliyati",
        "grant": 178,
        "contract": 150,
        "quotaGrant": 30,
        "quotaContract": 110
      }
    ],
    "studyModes": [
      "kunduzgi",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "tdiu",
    "code": "312",
    "name": "Toshkent Davlat Iqtisodiyot Universiteti (TDIU/TSUE)",
    "shortName": "TDIU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Iqtisodiyot va xalqaro moliya",
    "subjects": [
      "math_foreign",
      "math_physics"
    ],
    "grantScore": 165.2,
    "contractScore": 129,
    "grantQuota": 120,
    "contractQuota": 450,
    "contractPrice": "16,400,000 so'm",
    "minGrant": 165.2,
    "minContract": 129,
    "avgContractCost": "16,400,000 so'm",
    "rating": "4.8",
    "directionsCount": 48,
    "faculties": [
      {
        "name": "Xalqaro moliya va audit (ACCA akkreditatsiyasi)",
        "grant": 176,
        "contract": 145,
        "quotaGrant": 30,
        "quotaContract": 120
      },
      {
        "name": "Bank ishi va raqamli fintex",
        "grant": 168.5,
        "contract": 134.2,
        "quotaGrant": 35,
        "quotaContract": 140
      },
      {
        "name": "Ekonometrika va Katta ma'lumotlar tahlili (Big Data)",
        "grant": 165,
        "contract": 128,
        "quotaGrant": 25,
        "quotaContract": 80
      },
      {
        "name": "Jahon iqtisodiyoti va xalqaro biznes",
        "grant": 173.4,
        "contract": 140,
        "quotaGrant": 30,
        "quotaContract": 110
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 85,
    "distanceCost": "8,500,000 so'm",
    "distanceQuota": 250,
    "distanceDirections": [
      "Iqtisodiyot (Masofaviy)",
      "Buxgalteriya va audit (Masofaviy)",
      "Moliya va moliya texnologiyalari (Masofaviy)"
    ]
  },
  {
    "id": "tmi",
    "code": "313",
    "name": "Toshkent Moliya Instituti (TDIU Moliya Kampusi)",
    "shortName": "TMI",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Bank ishi, audit va moliya",
    "subjects": [
      "math_foreign",
      "math_physics"
    ],
    "grantScore": 163.8,
    "contractScore": 127.5,
    "grantQuota": 120,
    "contractQuota": 430,
    "contractPrice": "15,900,000 so'm",
    "minGrant": 163.8,
    "minContract": 127.5,
    "avgContractCost": "15,900,000 so'm",
    "rating": "4.8",
    "directionsCount": 28,
    "faculties": [
      {
        "name": "Moliya va moliyaviy texnologiyalar",
        "grant": 172,
        "contract": 138,
        "quotaGrant": 35,
        "quotaContract": 130
      },
      {
        "name": "Buxgalteriya hisobi va audit",
        "grant": 166.5,
        "contract": 131,
        "quotaGrant": 40,
        "quotaContract": 140
      },
      {
        "name": "Soliqlar va soliqqa tortish",
        "grant": 161,
        "contract": 124.5,
        "quotaGrant": 25,
        "quotaContract": 90
      },
      {
        "name": "Sug'urta ishi va tavakkalchiliklarni boshqarish",
        "grant": 158,
        "contract": 120,
        "quotaGrant": 20,
        "quotaContract": 70
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 81,
    "distanceCost": "8,200,000 so'm",
    "distanceQuota": 200,
    "distanceDirections": [
      "Bank ishi va audit (Masofaviy)",
      "Soliqlar va soliqqa tortish (Masofaviy)"
    ]
  },
  {
    "id": "tta",
    "code": "308",
    "name": "Toshkent Tibbiyot Akademiyasi (TTA)",
    "shortName": "TTA",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Davolash ishi va pediatriya",
    "subjects": [
      "bio_chem"
    ],
    "grantScore": 169.5,
    "contractScore": 138,
    "grantQuota": 295,
    "contractQuota": 850,
    "contractPrice": "19,500,000 so'm",
    "minGrant": 169.5,
    "minContract": 138,
    "avgContractCost": "19,500,000 so'm",
    "rating": "4.9",
    "directionsCount": 22,
    "faculties": [
      {
        "name": "Davolash ishi (General Medicine)",
        "grant": 178.6,
        "contract": 151.2,
        "quotaGrant": 140,
        "quotaContract": 400
      },
      {
        "name": "Pediatriya ishi",
        "grant": 172,
        "contract": 144.5,
        "quotaGrant": 90,
        "quotaContract": 230
      },
      {
        "name": "Stomatologiya",
        "grant": 181.2,
        "contract": 158,
        "quotaGrant": 25,
        "quotaContract": 120
      },
      {
        "name": "Tibbiy profilaktika va biotibbiyot",
        "grant": 158,
        "contract": 125,
        "quotaGrant": 40,
        "quotaContract": 100
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "jidu",
    "code": "310",
    "name": "Jahon Iqtisodiyoti va Diplomatiya Universiteti (JIDU/UWED)",
    "shortName": "JIDU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Xalqaro munosabatlar va diplomatiya",
    "subjects": [
      "history_foreign",
      "math_foreign",
      "history_law"
    ],
    "grantScore": 178.5,
    "contractScore": 152,
    "grantQuota": 65,
    "contractQuota": 220,
    "contractPrice": "22,400,000 so'm",
    "minGrant": 178.5,
    "minContract": 152,
    "avgContractCost": "22,400,000 so'm",
    "rating": "4.9",
    "directionsCount": 14,
    "faculties": [
      {
        "name": "Xalqaro munosabatlar va diplomatiya",
        "grant": 185,
        "contract": 162,
        "quotaGrant": 20,
        "quotaContract": 70
      },
      {
        "name": "Xalqaro iqtisodiyot va savdo",
        "grant": 180.5,
        "contract": 155,
        "quotaGrant": 25,
        "quotaContract": 85
      },
      {
        "name": "Xalqaro ommaviy huquq",
        "grant": 182,
        "contract": 157,
        "quotaGrant": 20,
        "quotaContract": 65
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "ozdjtu",
    "code": "304",
    "name": "O'zbekiston Davlat Jahon Tillari Universiteti (O'zDJTU)",
    "shortName": "O'zDJTU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Xorijiy til va adabiyoti (Ingliz tili)",
    "subjects": [
      "lang_foreign",
      "history_foreign"
    ],
    "grantScore": 164.5,
    "contractScore": 124,
    "grantQuota": 145,
    "contractQuota": 500,
    "contractPrice": "14,800,000 so'm",
    "minGrant": 164.5,
    "minContract": 124,
    "avgContractCost": "14,800,000 so'm",
    "rating": "4.8",
    "directionsCount": 38,
    "faculties": [
      {
        "name": "Ingliz tili nazariyasi va amaliyoti",
        "grant": 173,
        "contract": 139,
        "quotaGrant": 50,
        "quotaContract": 200
      },
      {
        "name": "Tarjima nazariyasi va amaliyoti (Sinxron)",
        "grant": 176.2,
        "contract": 144.5,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Nemis va roman filologiyasi",
        "grant": 160,
        "contract": 120,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Sharq tillari (Koreys, Xitoy, Yapon)",
        "grant": 169.5,
        "contract": 134,
        "quotaGrant": 30,
        "quotaContract": 100
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 88.5,
    "distanceCost": "8,800,000 so'm",
    "distanceQuota": 120,
    "distanceDirections": [
      "Gid hamrohligi va tarjimonlik faoliyati (Masofaviy)"
    ]
  },
  {
    "id": "tdshu",
    "code": "309",
    "name": "Toshkent Davlat Sharqshunoslik Universiteti (TDShU)",
    "shortName": "TDShU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Sharq tillari va xalqaro munosabatlar",
    "subjects": [
      "history_foreign",
      "lang_foreign",
      "history_law"
    ],
    "grantScore": 166,
    "contractScore": 128.5,
    "grantQuota": 90,
    "contractQuota": 290,
    "contractPrice": "15,200,000 so'm",
    "minGrant": 166,
    "minContract": 128.5,
    "avgContractCost": "15,200,000 so'm",
    "rating": "4.8",
    "directionsCount": 26,
    "faculties": [
      {
        "name": "Sharq mamlakatlari iqtisodiyoti va siyosati",
        "grant": 174,
        "contract": 138.5,
        "quotaGrant": 25,
        "quotaContract": 80
      },
      {
        "name": "Xitoy tili va adabiyoti",
        "grant": 171.5,
        "contract": 135,
        "quotaGrant": 20,
        "quotaContract": 70
      },
      {
        "name": "Arab filologiyasi va islomshunoslik",
        "grant": 168,
        "contract": 130,
        "quotaGrant": 25,
        "quotaContract": 75
      },
      {
        "name": "Koreys tili va madaniyati",
        "grant": 175,
        "contract": 141,
        "quotaGrant": 20,
        "quotaContract": 65
      }
    ],
    "studyModes": [
      "kunduzgi",
      "kechki"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "tdpu",
    "code": "307",
    "name": "Nizomiy nomidagi Toshkent Davlat Pedagogika Universiteti (TDPU)",
    "shortName": "TDPU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Boshlang'ich ta'lim va pedagogika",
    "subjects": [
      "pedagogy_math",
      "pedagogy_lang",
      "math_physics",
      "bio_chem",
      "lang_history"
    ],
    "grantScore": 144,
    "contractScore": 106,
    "grantQuota": 135,
    "contractQuota": 450,
    "contractPrice": "12,600,000 so'm",
    "minGrant": 144,
    "minContract": 106,
    "avgContractCost": "12,600,000 so'm",
    "rating": "4.7",
    "directionsCount": 52,
    "faculties": [
      {
        "name": "Boshlang'ich ta'lim metodikasi",
        "grant": 154,
        "contract": 118,
        "quotaGrant": 40,
        "quotaContract": 140
      },
      {
        "name": "Matematika va informatika o'qitish metodikasi",
        "grant": 148.5,
        "contract": 110,
        "quotaGrant": 35,
        "quotaContract": 120
      },
      {
        "name": "Maktabgacha ta'lim pedagogikasi",
        "grant": 138,
        "contract": 98,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Maxsus pedagogika (Logopediya va surdopedagogika)",
        "grant": 156,
        "contract": 121,
        "quotaGrant": 25,
        "quotaContract": 80
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 78,
    "distanceCost": "7,200,000 so'm",
    "distanceQuota": 350,
    "distanceDirections": [
      "Pedagogika va psixologiya (Masofaviy)",
      "Boshlang'ich ta'lim (Masofaviy)"
    ]
  },
  {
    "id": "taqu",
    "code": "311",
    "name": "Toshkent Arxitektura-Qurilish Universiteti (TAQU)",
    "shortName": "TAQU",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Arxitektura va bino-inshootlar qurilishi",
    "subjects": [
      "math_physics",
      "creative_arts"
    ],
    "grantScore": 146,
    "contractScore": 104,
    "grantQuota": 90,
    "contractQuota": 285,
    "contractPrice": "14,800,000 so'm",
    "minGrant": 146,
    "minContract": 104,
    "avgContractCost": "14,800,000 so'm",
    "rating": "4.7",
    "directionsCount": 32,
    "faculties": [
      {
        "name": "Bino va inshootlar qurilishi",
        "grant": 152,
        "contract": 112,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Arxitektura (shaharsozlik va landshaft dizayni)",
        "grant": 161,
        "contract": 122.5,
        "quotaGrant": 25,
        "quotaContract": 85
      },
      {
        "name": "Muhandislik kommunikatsiyalari qurilishi",
        "grant": 139,
        "contract": 98,
        "quotaGrant": 30,
        "quotaContract": 90
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 76,
    "distanceCost": "7,800,000 so'm",
    "distanceQuota": 140,
    "distanceDirections": [
      "Bino va inshootlar qurilishi (Masofaviy)"
    ]
  },
  {
    "id": "tkti",
    "code": "314",
    "name": "Toshkent Kimyo-Texnologiya Instituti (TKTI)",
    "shortName": "TKTI",
    "region": "Toshkent shahri",
    "type": "Davlat OTM",
    "direction": "Kimyoviy texnologiya va farmatsevtika",
    "subjects": [
      "chem_physics",
      "bio_chem"
    ],
    "grantScore": 138,
    "contractScore": 96,
    "grantQuota": 80,
    "contractQuota": 255,
    "contractPrice": "12,900,000 so'm",
    "minGrant": 138,
    "minContract": 96,
    "avgContractCost": "12,900,000 so'm",
    "rating": "4.6",
    "directionsCount": 34,
    "faculties": [
      {
        "name": "Oziq-ovqat texnologiyasi va xavfsizligi",
        "grant": 145,
        "contract": 105,
        "quotaGrant": 30,
        "quotaContract": 100
      },
      {
        "name": "Neft va gazni qayta ishlash texnologiyasi",
        "grant": 151,
        "contract": 110,
        "quotaGrant": 25,
        "quotaContract": 80
      },
      {
        "name": "Farmatsevtika biotexnologiyasi",
        "grant": 154.5,
        "contract": 116,
        "quotaGrant": 25,
        "quotaContract": 75
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 71.5,
    "distanceCost": "7,400,000 so'm",
    "distanceQuota": 150,
    "distanceDirections": [
      "Oziq-ovqat texnologiyasi (Masofaviy)",
      "Kimyoviy texnologiya (Masofaviy)"
    ]
  },
  {
    "id": "inha",
    "code": "901",
    "name": "Toshkent shahridagi Inha Universiteti (IUT)",
    "shortName": "Inha",
    "region": "Toshkent shahri",
    "type": "Xalqaro filial",
    "direction": "Kompyuter va dasturiy injiniring (CSE)",
    "subjects": [
      "math_physics",
      "math_foreign"
    ],
    "grantScore": 168,
    "contractScore": 120,
    "grantQuota": 95,
    "contractQuota": 510,
    "contractPrice": "32,500,000 so'm",
    "minGrant": 168,
    "minContract": 120,
    "avgContractCost": "32,500,000 so'm",
    "rating": "4.9",
    "directionsCount": 8,
    "faculties": [
      {
        "name": "Kompyuter va dasturiy muhandislik (SOCIE)",
        "grant": 175,
        "contract": 128,
        "quotaGrant": 50,
        "quotaContract": 250
      },
      {
        "name": "Logistika va xalqaro biznes (SBL)",
        "grant": 164,
        "contract": 118,
        "quotaGrant": 25,
        "quotaContract": 180
      },
      {
        "name": "Sun'iy intellekt tizimlari",
        "grant": 178,
        "contract": 132,
        "quotaGrant": 20,
        "quotaContract": 80
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "wiut",
    "code": "902",
    "name": "Toshkentdagi Xalqaro Vestminster Universiteti (WIUT)",
    "shortName": "WIUT",
    "region": "Toshkent shahri",
    "type": "Xalqaro filial",
    "direction": "Biznes boshqaruvi va moliya (BSc/BA)",
    "subjects": [
      "math_foreign",
      "math_physics"
    ],
    "grantScore": 170,
    "contractScore": 125,
    "grantQuota": 85,
    "contractQuota": 610,
    "contractPrice": "34,000,000 so'm",
    "minGrant": 170,
    "minContract": 125,
    "avgContractCost": "34,000,000 so'm",
    "rating": "4.9",
    "directionsCount": 12,
    "faculties": [
      {
        "name": "Biznes axborot tizimlari (BIS)",
        "grant": 176.5,
        "contract": 132,
        "quotaGrant": 30,
        "quotaContract": 220
      },
      {
        "name": "Iqtisodiyot va moliya (Economics with Finance)",
        "grant": 174,
        "contract": 130,
        "quotaGrant": 35,
        "quotaContract": 250
      },
      {
        "name": "Tijorat huquqi (Commercial Law)",
        "grant": 179,
        "contract": 136,
        "quotaGrant": 20,
        "quotaContract": 140
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "turin",
    "code": "904",
    "name": "Toshkent shahridagi Turin Politexnika Universiteti (TTPU)",
    "shortName": "Turin",
    "region": "Toshkent shahri",
    "type": "Xalqaro filial",
    "direction": "Mexatronika, avtomobilsozlik va IT",
    "subjects": [
      "math_physics"
    ],
    "grantScore": 152,
    "contractScore": 108,
    "grantQuota": 80,
    "contractQuota": 330,
    "contractPrice": "29,000,000 so'm",
    "minGrant": 152,
    "minContract": 108,
    "avgContractCost": "29,000,000 so'm",
    "rating": "4.8",
    "directionsCount": 12,
    "faculties": [
      {
        "name": "Avtomobilsozlik va aerokosmik muhandislik",
        "grant": 155,
        "contract": 110,
        "quotaGrant": 30,
        "quotaContract": 120
      },
      {
        "name": "Mashinasozlik va mexatronika",
        "grant": 149,
        "contract": 104,
        "quotaGrant": 25,
        "quotaContract": 100
      },
      {
        "name": "Dasturiy ta'minot va axborot texnologiyalari",
        "grant": 168,
        "contract": 122,
        "quotaGrant": 25,
        "quotaContract": 110
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "cau",
    "code": "910",
    "name": "Central Asian University (CAU / sobiq Akfa)",
    "shortName": "CAU",
    "region": "Toshkent shahri",
    "type": "Nodavlat",
    "direction": "Tibbiyot, kompyuter fanlari va biznes",
    "subjects": [
      "bio_chem",
      "math_foreign",
      "math_physics"
    ],
    "grantScore": 165,
    "contractScore": 115,
    "grantQuota": 115,
    "contractQuota": 670,
    "contractPrice": "36,000,000 so'm",
    "minGrant": 165,
    "minContract": 115,
    "avgContractCost": "36,000,000 so'm",
    "rating": "4.8",
    "directionsCount": 18,
    "faculties": [
      {
        "name": "Xalqaro tibbiyot maktabi (MD)",
        "grant": 177,
        "contract": 135,
        "quotaGrant": 40,
        "quotaContract": 260
      },
      {
        "name": "Stomatologiya va jag' jarrohligi",
        "grant": 174,
        "contract": 130,
        "quotaGrant": 20,
        "quotaContract": 120
      },
      {
        "name": "Muhandislik va axborot texnologiyalari",
        "grant": 167,
        "contract": 118,
        "quotaGrant": 30,
        "quotaContract": 150
      },
      {
        "name": "Biznes maktabi (MBA tayyorgarlik)",
        "grant": 164,
        "contract": 112,
        "quotaGrant": 25,
        "quotaContract": 140
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy"
    ],
    "distanceAvailable": true,
    "distanceScore": 68,
    "distanceCost": "11,500,000 so'm",
    "distanceQuota": 200,
    "distanceDirections": [
      "Biznes boshqaruvi va Marketing (Masofaviy)",
      "Axborot texnologiyalari (Masofaviy)"
    ]
  },
  {
    "id": "webster",
    "code": "908",
    "name": "Webster Universiteti Toshkent filiali",
    "shortName": "Webster",
    "region": "Toshkent shahri",
    "type": "Xalqaro filial",
    "direction": "Media kommunikatsiyalari va biznes",
    "subjects": [
      "math_foreign",
      "lang_foreign"
    ],
    "grantScore": 166,
    "contractScore": 118,
    "grantQuota": 70,
    "contractQuota": 570,
    "contractPrice": "33,000,000 so'm",
    "minGrant": 166,
    "minContract": 118,
    "avgContractCost": "33,000,000 so'm",
    "rating": "4.8",
    "directionsCount": 10,
    "faculties": [
      {
        "name": "Biznes boshqaruvi (BSBA)",
        "grant": 172,
        "contract": 124,
        "quotaGrant": 25,
        "quotaContract": 220
      },
      {
        "name": "Kompyuter fanlari (Computer Science)",
        "grant": 175.5,
        "contract": 128,
        "quotaGrant": 25,
        "quotaContract": 200
      },
      {
        "name": "Xalqaro munosabatlar va media",
        "grant": 168,
        "contract": 119,
        "quotaGrant": 20,
        "quotaContract": 150
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "samdu",
    "code": "320",
    "name": "Sharof Rashidov nomidagi Samarqand Davlat Universiteti (SamDU)",
    "shortName": "SamDU",
    "region": "Samarqand",
    "type": "Davlat OTM",
    "direction": "Amaliy matematika va raqamli texnologiyalar",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "math_geo",
      "math_foreign"
    ],
    "grantScore": 151,
    "contractScore": 108,
    "grantQuota": 105,
    "contractQuota": 335,
    "contractPrice": "13,400,000 so'm",
    "minGrant": 151,
    "minContract": 108,
    "avgContractCost": "13,400,000 so'm",
    "rating": "4.8",
    "directionsCount": 72,
    "faculties": [
      {
        "name": "Raqamli texnologiyalar va sun'iy intellekt",
        "grant": 165,
        "contract": 122,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Yurisprudensiya",
        "grant": 177,
        "contract": 148,
        "quotaGrant": 20,
        "quotaContract": 75
      },
      {
        "name": "Biologiya va nanotexnologiyalar",
        "grant": 146,
        "contract": 102,
        "quotaGrant": 25,
        "quotaContract": 70
      },
      {
        "name": "Tarix va arxeologiya",
        "grant": 154,
        "contract": 114,
        "quotaGrant": 25,
        "quotaContract": 80
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 80,
    "distanceCost": "7,500,000 so'm",
    "distanceQuota": 250,
    "distanceDirections": [
      "Amaliy matematika (Masofaviy)",
      "Filologiya (Masofaviy)",
      "Tarix (Masofaviy)"
    ]
  },
  {
    "id": "samdtu",
    "code": "321",
    "name": "Samarqand Davlat Tibbiyot Universiteti (SamDTU)",
    "shortName": "SamDTU",
    "region": "Samarqand",
    "type": "Davlat OTM",
    "direction": "Davolash ishi va stomatologiya",
    "subjects": [
      "bio_chem"
    ],
    "grantScore": 168,
    "contractScore": 136,
    "grantQuota": 220,
    "contractQuota": 660,
    "contractPrice": "18,800,000 so'm",
    "minGrant": 168,
    "minContract": 136,
    "avgContractCost": "18,800,000 so'm",
    "rating": "4.8",
    "directionsCount": 20,
    "faculties": [
      {
        "name": "Davolash ishi",
        "grant": 176.4,
        "contract": 148,
        "quotaGrant": 120,
        "quotaContract": 350
      },
      {
        "name": "Pediatriya ishi",
        "grant": 170,
        "contract": 141,
        "quotaGrant": 75,
        "quotaContract": 210
      },
      {
        "name": "Stomatologiya",
        "grant": 179.5,
        "contract": 154,
        "quotaGrant": 25,
        "quotaContract": 100
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "samdaqi",
    "code": "323",
    "name": "Samarqand Davlat Arxitektura-Qurilish Instituti (SamDAQI)",
    "shortName": "SamDAQI",
    "region": "Samarqand",
    "type": "Davlat OTM",
    "direction": "Arxitektura va shaharsozlik",
    "subjects": [
      "math_physics",
      "creative_arts"
    ],
    "grantScore": 139,
    "contractScore": 96,
    "grantQuota": 55,
    "contractQuota": 180,
    "contractPrice": "12,500,000 so'm",
    "minGrant": 139,
    "minContract": 96,
    "avgContractCost": "12,500,000 so'm",
    "rating": "4.6",
    "directionsCount": 30,
    "faculties": [
      {
        "name": "Arxitektura va shaharsozlik",
        "grant": 156,
        "contract": 115,
        "quotaGrant": 25,
        "quotaContract": 85
      },
      {
        "name": "Qurilish muhandisligi va geodeziya",
        "grant": 142,
        "contract": 99,
        "quotaGrant": 30,
        "quotaContract": 95
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 73.5,
    "distanceCost": "7,200,000 so'm",
    "distanceQuota": 120,
    "distanceDirections": [
      "Qurilish muhandisligi (Masofaviy)",
      "Geodeziya va kartografiya (Masofaviy)"
    ]
  },
  {
    "id": "fardu",
    "code": "330",
    "name": "Farg'ona Davlat Universiteti (FarDU)",
    "shortName": "FarDU",
    "region": "Farg'ona",
    "type": "Davlat OTM",
    "direction": "Fizika, matematika va IT",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "pedagogy_math",
      "math_foreign"
    ],
    "grantScore": 148.5,
    "contractScore": 106,
    "grantQuota": 120,
    "contractQuota": 390,
    "contractPrice": "12,800,000 so'm",
    "minGrant": 148.5,
    "minContract": 106,
    "avgContractCost": "12,800,000 so'm",
    "rating": "4.8",
    "directionsCount": 68,
    "faculties": [
      {
        "name": "Dasturiy injiniring va IT-menejment",
        "grant": 162,
        "contract": 119,
        "quotaGrant": 30,
        "quotaContract": 95
      },
      {
        "name": "Iqtisodiyot va biznes tahlil",
        "grant": 158,
        "contract": 121,
        "quotaGrant": 25,
        "quotaContract": 85
      },
      {
        "name": "Ingliz tili va adabiyoti",
        "grant": 165.5,
        "contract": 130,
        "quotaGrant": 35,
        "quotaContract": 120
      },
      {
        "name": "Tibbiyot va bioinjiniring",
        "grant": 171,
        "contract": 139,
        "quotaGrant": 30,
        "quotaContract": 90
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 77,
    "distanceCost": "7,200,000 so'm",
    "distanceQuota": 220,
    "distanceDirections": [
      "Amaliy matematika va informatika (Masofaviy)",
      "Boshlang'ich ta'lim (Masofaviy)"
    ]
  },
  {
    "id": "farpi",
    "code": "332",
    "name": "Farg'ona Politexnika Instituti (FarPI)",
    "shortName": "FarPI",
    "region": "Farg'ona",
    "type": "Davlat OTM",
    "direction": "Avtomatlashtirish va muhandislik",
    "subjects": [
      "math_physics",
      "chem_physics"
    ],
    "grantScore": 139.5,
    "contractScore": 94,
    "grantQuota": 90,
    "contractQuota": 280,
    "contractPrice": "12,200,000 so'm",
    "minGrant": 139.5,
    "minContract": 94,
    "avgContractCost": "12,200,000 so'm",
    "rating": "4.7",
    "directionsCount": 46,
    "faculties": [
      {
        "name": "Energetika va elektrotexnika",
        "grant": 147,
        "contract": 102,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Mexatronika va robototexnika",
        "grant": 149,
        "contract": 105,
        "quotaGrant": 25,
        "quotaContract": 80
      },
      {
        "name": "Kimyoviy texnologiya",
        "grant": 141,
        "contract": 95,
        "quotaGrant": 30,
        "quotaContract": 90
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 72,
    "distanceCost": "7,000,000 so'm",
    "distanceQuota": 160,
    "distanceDirections": [
      "Avtomatlashtirish va boshqaruv (Masofaviy)",
      "Mashinasozlik texnologiyasi (Masofaviy)"
    ]
  },
  {
    "id": "adu",
    "code": "335",
    "name": "Z.M. Bobur nomidagi Andijon Davlat Universiteti (AndDU)",
    "shortName": "AndDU",
    "region": "Andijon",
    "type": "Davlat OTM",
    "direction": "Biotexnologiya va umumiy biologiya",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "pedagogy_math",
      "math_foreign"
    ],
    "grantScore": 147,
    "contractScore": 104.5,
    "grantQuota": 90,
    "contractQuota": 280,
    "contractPrice": "12,600,000 so'm",
    "minGrant": 147,
    "minContract": 104.5,
    "avgContractCost": "12,600,000 so'm",
    "rating": "4.7",
    "directionsCount": 60,
    "faculties": [
      {
        "name": "Kompyuter ilmlari va amaliy dasturlash",
        "grant": 160,
        "contract": 118,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Filologiya va tillarni o'qitish (Ingliz tili)",
        "grant": 166,
        "contract": 131,
        "quotaGrant": 35,
        "quotaContract": 115
      },
      {
        "name": "Biologiya va ekologiya",
        "grant": 144,
        "contract": 101,
        "quotaGrant": 25,
        "quotaContract": 75
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 75.5,
    "distanceCost": "7,000,000 so'm",
    "distanceQuota": 200,
    "distanceDirections": [
      "Biologiya (Masofaviy)",
      "Boshlang'ich ta'lim (Masofaviy)",
      "Matematika (Masofaviy)"
    ]
  },
  {
    "id": "adti",
    "code": "336",
    "name": "Andijon Davlat Tibbiyot Instituti (ADTI)",
    "shortName": "ADTI",
    "region": "Andijon",
    "type": "Davlat OTM",
    "direction": "Davolash ishi va pediatriya",
    "subjects": [
      "bio_chem"
    ],
    "grantScore": 167.5,
    "contractScore": 135,
    "grantQuota": 195,
    "contractQuota": 590,
    "contractPrice": "18,500,000 so'm",
    "minGrant": 167.5,
    "minContract": 135,
    "avgContractCost": "18,500,000 so'm",
    "rating": "4.8",
    "directionsCount": 16,
    "faculties": [
      {
        "name": "Davolash ishi",
        "grant": 175,
        "contract": 146,
        "quotaGrant": 110,
        "quotaContract": 310
      },
      {
        "name": "Pediatriya ishi",
        "grant": 169,
        "contract": 139,
        "quotaGrant": 65,
        "quotaContract": 190
      },
      {
        "name": "Stomatologiya",
        "grant": 178,
        "contract": 152,
        "quotaGrant": 20,
        "quotaContract": 90
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "namdu",
    "code": "340",
    "name": "Namangan Davlat Universiteti (NamDU)",
    "shortName": "NamDU",
    "region": "Namangan",
    "type": "Davlat OTM",
    "direction": "Axborot tizimlari va amaliy matematika",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "pedagogy_math",
      "math_foreign"
    ],
    "grantScore": 146,
    "contractScore": 103,
    "grantQuota": 90,
    "contractQuota": 275,
    "contractPrice": "12,500,000 so'm",
    "minGrant": 146,
    "minContract": 103,
    "avgContractCost": "12,500,000 so'm",
    "rating": "4.7",
    "directionsCount": 56,
    "faculties": [
      {
        "name": "Axborot texnologiyalari va raqamli iqtisodiyot",
        "grant": 159,
        "contract": 116,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Xorijiy filologiya (Ingliz, Nemis)",
        "grant": 164.5,
        "contract": 128,
        "quotaGrant": 35,
        "quotaContract": 110
      },
      {
        "name": "Kimyo va tibbiy diagnostika",
        "grant": 147,
        "contract": 104,
        "quotaGrant": 25,
        "quotaContract": 75
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 74,
    "distanceCost": "7,000,000 so'm",
    "distanceQuota": 190,
    "distanceDirections": [
      "Axborot tizimlari va texnologiyalari (Masofaviy)",
      "Iqtisodiyot (Masofaviy)"
    ]
  },
  {
    "id": "nammqi",
    "code": "342",
    "name": "Namangan Muhandislik-Qurilish Instituti (NamMQI)",
    "shortName": "NamMQI",
    "region": "Namangan",
    "type": "Davlat OTM",
    "direction": "Transport logistikasi va energetika",
    "subjects": [
      "math_physics"
    ],
    "grantScore": 137,
    "contractScore": 92.5,
    "grantQuota": 55,
    "contractQuota": 165,
    "contractPrice": "11,900,000 so'm",
    "minGrant": 137,
    "minContract": 92.5,
    "avgContractCost": "11,900,000 so'm",
    "rating": "4.6",
    "directionsCount": 38,
    "faculties": [
      {
        "name": "Transport vositalari muhandisligi",
        "grant": 144,
        "contract": 99,
        "quotaGrant": 30,
        "quotaContract": 85
      },
      {
        "name": "Bino va sanoat inshootlari qurilishi",
        "grant": 141,
        "contract": 95,
        "quotaGrant": 25,
        "quotaContract": 80
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi"
    ],
    "distanceAvailable": true,
    "distanceScore": 71,
    "distanceCost": "6,900,000 so'm",
    "distanceQuota": 130,
    "distanceDirections": [
      "Transport logistikasi (Masofaviy)",
      "Energetika (Masofaviy)"
    ]
  },
  {
    "id": "buxdu",
    "code": "345",
    "name": "Buxoro Davlat Universiteti (BuxDU)",
    "shortName": "BuxDU",
    "region": "Buxoro",
    "type": "Davlat OTM",
    "direction": "Tarix, turizm va xorijiy filologiya",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "math_geo",
      "math_foreign"
    ],
    "grantScore": 149,
    "contractScore": 107,
    "grantQuota": 120,
    "contractQuota": 385,
    "contractPrice": "13,000,000 so'm",
    "minGrant": 149,
    "minContract": 107,
    "avgContractCost": "13,000,000 so'm",
    "rating": "4.8",
    "directionsCount": 64,
    "faculties": [
      {
        "name": "Turizm va mehmondo'stlik menejmenti",
        "grant": 158,
        "contract": 120,
        "quotaGrant": 30,
        "quotaContract": 95
      },
      {
        "name": "Dasturiy injiniring",
        "grant": 163.5,
        "contract": 121,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Tarix va Islom sivilizatsiyasi",
        "grant": 156,
        "contract": 116,
        "quotaGrant": 25,
        "quotaContract": 80
      },
      {
        "name": "Ingliz tili va adabiyoti",
        "grant": 166,
        "contract": 130,
        "quotaGrant": 35,
        "quotaContract": 120
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 77.5,
    "distanceCost": "7,500,000 so'm",
    "distanceQuota": 220,
    "distanceDirections": [
      "Turizm va mehmondo'stlik (Masofaviy)",
      "Amaliy matematika (Masofaviy)",
      "Xorijiy til va adabiyoti (Masofaviy)"
    ]
  },
  {
    "id": "bdti",
    "code": "347",
    "name": "Abu Ali ibn Sino nomidagi Buxoro Davlat Tibbiyot Instituti",
    "shortName": "BDTI",
    "region": "Buxoro",
    "type": "Davlat OTM",
    "direction": "Davolash ishi va stomatologiya",
    "subjects": [
      "bio_chem"
    ],
    "grantScore": 168,
    "contractScore": 136,
    "grantQuota": 125,
    "contractQuota": 385,
    "contractPrice": "18,600,000 so'm",
    "minGrant": 168,
    "minContract": 136,
    "avgContractCost": "18,600,000 so'm",
    "rating": "4.8",
    "directionsCount": 18,
    "faculties": [
      {
        "name": "Davolash ishi",
        "grant": 175.5,
        "contract": 147,
        "quotaGrant": 100,
        "quotaContract": 290
      },
      {
        "name": "Stomatologiya",
        "grant": 179,
        "contract": 153,
        "quotaGrant": 25,
        "quotaContract": 95
      }
    ],
    "studyModes": [
      "kunduzgi"
    ],
    "distanceAvailable": false,
    "distanceScore": null,
    "distanceCost": null,
    "distanceQuota": 0,
    "distanceDirections": []
  },
  {
    "id": "urdu",
    "code": "355",
    "name": "Urganch Davlat Universiteti (UrDU)",
    "shortName": "UrDU",
    "region": "Xorazm",
    "type": "Davlat OTM",
    "direction": "Matematika, fizika va axborot texnologiyalari",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "math_geo",
      "math_foreign"
    ],
    "grantScore": 147.5,
    "contractScore": 105,
    "grantQuota": 90,
    "contractQuota": 270,
    "contractPrice": "12,700,000 so'm",
    "minGrant": 147.5,
    "minContract": 105,
    "avgContractCost": "12,700,000 so'm",
    "rating": "4.7",
    "directionsCount": 58,
    "faculties": [
      {
        "name": "Axborot xavfsizligi va dasturlash",
        "grant": 161,
        "contract": 119,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Fizika va quyosh energetikasi",
        "grant": 141,
        "contract": 95,
        "quotaGrant": 25,
        "quotaContract": 70
      },
      {
        "name": "Xorijiy filologiya (Ingliz tili)",
        "grant": 165,
        "contract": 129,
        "quotaGrant": 35,
        "quotaContract": 110
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 74.5,
    "distanceCost": "7,200,000 so'm",
    "distanceQuota": 180,
    "distanceDirections": [
      "Matematika va axborot texnologiyalari (Masofaviy)",
      "Filologiya (Masofaviy)"
    ]
  },
  {
    "id": "qardu",
    "code": "350",
    "name": "Qarshi Davlat Universiteti (QarDU)",
    "shortName": "QarDU",
    "region": "Qashqadaryo",
    "type": "Davlat OTM",
    "direction": "Neft-gaz ishi va amaliy matematika",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "math_geo",
      "pedagogy_math",
      "math_foreign"
    ],
    "grantScore": 145,
    "contractScore": 102,
    "grantQuota": 100,
    "contractQuota": 295,
    "contractPrice": "12,400,000 so'm",
    "minGrant": 145,
    "minContract": 102,
    "avgContractCost": "12,400,000 so'm",
    "rating": "4.7",
    "directionsCount": 58,
    "faculties": [
      {
        "name": "Neft-gaz geologiyasi va qidiruv",
        "grant": 152,
        "contract": 110,
        "quotaGrant": 30,
        "quotaContract": 85
      },
      {
        "name": "Amaliy matematika va informatika",
        "grant": 156,
        "contract": 114,
        "quotaGrant": 30,
        "quotaContract": 90
      },
      {
        "name": "Tibbiyot fakulteti (Davolash ishi)",
        "grant": 172,
        "contract": 142,
        "quotaGrant": 40,
        "quotaContract": 120
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 73,
    "distanceCost": "7,200,000 so'm",
    "distanceQuota": 190,
    "distanceDirections": [
      "Neft-gaz ishi (Masofaviy)",
      "Geografiya (Masofaviy)",
      "Boshlang'ich ta'lim (Masofaviy)"
    ]
  },
  {
    "id": "terdu",
    "code": "352",
    "name": "Termiz Davlat Universiteti (TerDU)",
    "shortName": "TerDU",
    "region": "Surxondaryo",
    "type": "Davlat OTM",
    "direction": "Biologiya, qishloq xo'jaligi va pedagogika",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "lang_history",
      "pedagogy_math",
      "math_foreign"
    ],
    "grantScore": 143,
    "contractScore": 100,
    "grantQuota": 45,
    "contractQuota": 140,
    "contractPrice": "12,200,000 so'm",
    "minGrant": 143,
    "minContract": 100,
    "avgContractCost": "12,200,000 so'm",
    "rating": "4.6",
    "directionsCount": 52,
    "faculties": [
      {
        "name": "Arxeologiya va qadimiy osori-atiqalar",
        "grant": 149,
        "contract": 106,
        "quotaGrant": 20,
        "quotaContract": 60
      },
      {
        "name": "Axborot tizimlari va texnologiyalari",
        "grant": 155,
        "contract": 112,
        "quotaGrant": 25,
        "quotaContract": 80
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 70,
    "distanceCost": "6,800,000 so'm",
    "distanceQuota": 160,
    "distanceDirections": [
      "Biologiya (Masofaviy)",
      "Tarix (Masofaviy)",
      "Pedagogika (Masofaviy)"
    ]
  },
  {
    "id": "qdu",
    "code": "365",
    "name": "Berdaq nomidagi Qoraqalpoq Davlat Universiteti (QDU)",
    "shortName": "QDU",
    "region": "Qoraqalpog'iston",
    "type": "Davlat OTM",
    "direction": "Amaliy matematika, ekologiya va filologiya",
    "subjects": [
      "math_physics",
      "bio_chem",
      "lang_foreign",
      "history_law",
      "math_foreign",
      "lang_history",
      "math_geo"
    ],
    "grantScore": 138,
    "contractScore": 95,
    "grantQuota": 70,
    "contractQuota": 200,
    "contractPrice": "12,300,000 so'm",
    "minGrant": 138,
    "minContract": 95,
    "avgContractCost": "12,300,000 so'm",
    "rating": "4.7",
    "directionsCount": 62,
    "faculties": [
      {
        "name": "Dasturiy injiniring",
        "grant": 153,
        "contract": 109,
        "quotaGrant": 25,
        "quotaContract": 75
      },
      {
        "name": "Qoraqalpoq tili va adabiyoti",
        "grant": 142,
        "contract": 98,
        "quotaGrant": 20,
        "quotaContract": 60
      },
      {
        "name": "Geografiya va Orolbo'yi ekologiyasi",
        "grant": 133,
        "contract": 89,
        "quotaGrant": 25,
        "quotaContract": 65
      }
    ],
    "studyModes": [
      "kunduzgi",
      "masofaviy",
      "sirtqi",
      "kechki"
    ],
    "distanceAvailable": true,
    "distanceScore": 69,
    "distanceCost": "6,800,000 so'm",
    "distanceQuota": 170,
    "distanceDirections": [
      "Ekologiya va atrof-muhit muhofazasi (Masofaviy)",
      "Amaliy matematika (Masofaviy)"
    ]
  }
];

// LocalStorage va sinxronizatsiya
var UNIVERSITIES_DATABASE = UNIVERSITIES_RAW_DATA;

try {
  if (typeof localStorage !== 'undefined') {
    const customUnivs = localStorage.getItem('student_compass_univs');
    if (customUnivs) {
      const parsed = JSON.parse(customUnivs);
      if (Array.isArray(parsed) && parsed.length > 0) {
        UNIVERSITIES_DATABASE = parsed;
      }
    }
  }
} catch (e) {
  console.warn('LocalStorage load error in universities.js:', e);
}

if (typeof window !== 'undefined') {
  window.UNIVERSITIES_RAW_DATA = UNIVERSITIES_RAW_DATA;
  window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIVERSITIES_DATABASE = UNIVERSITIES_RAW_DATA;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { UNIVERSITIES_RAW_DATA, UNIVERSITIES_DATABASE };
}
