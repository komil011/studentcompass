/**
 * StudentCompass — Multilingual (i18n) Engine
 * Full language dictionary for Uzbek (UZ), Russian (RU), and English (EN).
 */

const TRANSLATIONS = {
  uz: {
    // Navigation
    nav_home: "Asosiy",
    nav_prognosis: "Ball Prognozi",
    nav_universities: "OTMlar Bazasi",
    nav_privileges: "Imtiyozlar",
    nav_roadmap: "Qabul 2027",
    nav_tests: "Blok Testlar",
    nav_centers: "Markazlar",
    nav_saved: "Saqlangan OTMlar",
    nav_login: "Kabinetga kirish",
    nav_profile_edit: "Profilni tahrirlash",
    nav_logout: "Chiqish",
    live_badge: "2026-yilgi rasmiy qabul natijalari • 2027/2028 qabul bazasi",

    // Hero Section
    hero_title_1: "Talabalik sari",
    hero_title_gradient: "eng aniq va xolis",
    hero_title_2: "yo'nalish",
    hero_desc: "O'zbekistondagi barcha davlat va xususiy OTMlar bazasi, o'tgan yillardagi real o'tish ballari tahlili hamda DTM balingiz bo'yicha grant va kontrakt imkoniyatingizni matematik aniqlikda bashorat qiluvchi platforma.",
    hero_cta_calc: "Ballni hisoblash va tekshirish",
    hero_cta_explore: "OTMlarni ko'rish",
    metric_univs: "Rasmiy OTMlar bazasi",
    metric_accuracy: "Yo'nalish va ixtisoslik",
    metric_users: "DTM rasmiy shkalasi",

    // Hero Widget Card
    mock_univ_name: "O'zbekiston Milliy Universiteti",
    mock_direction: "Axborot xavfsizligi (Kunduzgi)",
    mock_chance_grant: "Grant ehtimoli: 85%",
    mock_sim_score: "Simulyatsiya balli:",
    mock_quota_grant: "Davlat Granti (Kvota: 25)",
    mock_quota_contract: "To'lov-shartnoma (Kvota: 75)",
    mock_high: "Yuqori (85%)",
    mock_guaranteed: "Kafolatlangan (99%)",
    mock_min_grant: "2026 Grant o'tish balli:",
    mock_min_contract: "2026 Kontrakt o'tish:",
    mock_agency_note: "DTM rasmiy Bilimni baholash agentligi statistik modeli asosida real vaqtda yangilanadi.",

    // Smart Prognosis Section
    prog_badge: "Sun'iy intellekt & Statistika",
    prog_title: "Smart Ball Prognostikasi",
    prog_desc: "Fanlar majmuangizni tanlang, to'plagan yoki kutilayotgan test balingizni kiriting va OTMlarga kirish foizlarini real vaqtda ko'ring.",
    prog_step1_label: "1. Fanlar majmuasini tanlang:",
    prog_step2_label: "2. To'plangan / Taxminiy DTM balli:",
    prog_step3_label: "3. Mavjud imtiyoz yoki sertifikat:",
    prog_priv_ielts_title: "C1 / B2 Xalqaro Til Sertifikati",
    prog_priv_ielts_desc: "Chet tili blokidan maksimal 100% ball (63.0 yoki 93.0 ball) taqdim etiladi",
    prog_priv_army_title: "Harbiy qism qo'mondonligi tavsiyanomasi",
    prog_priv_army_desc: "To'plangan ballga nisbatan +50% qo'shimcha ball imtiyozi",
    prog_effective_score: "Hisoblangan samarali ball:",
    prog_status: "Holat:",
    prog_results_title: "Universitetlar bo'yicha ehtimolliklar",
    prog_results_subtitle: "Ushbu yo'nalishdagi nufuzli OTMlar tahlili",
    prog_results_stat: "Statistika: 2026-yil natijalari",
    prog_results_table_link: "To'liq OTMlar katalogi",
    prog_filter_all: "Barchasi",
    prog_filter_grant: "Grant (≥70%)",
    prog_filter_contract: "Kontrakt (≥80%)",
    prog_filter_my5: "Mening 5 ta OTMim",
    prog_search_placeholder: "OTM nomini qidiring (masalan: TATU, O'zMU)...",
    prog_region_all: "Barcha viloyatlar",
    prog_my5_empty_title: "Hozircha 5 ta OTM tanlanmagan",
    prog_my5_empty_desc: "DTM tizimidagi kabi o'zingiz maqsad qilgan 5 tagacha OTMni kartalardagi '+ 5 talikka' tugmasi orqali tanlang.",
    prog_btn_add_my5: "+ 5 talikka",
    prog_btn_in_my5: "Tanlangan",

    // Universities Section
    univ_badge: "Interaktiv Katalog",
    univ_title: "OTMlar va Yo'nalishlar Bazasi",
    univ_desc: "Grant va kontrakt ballari, qabul kvotalari hamda yillik kontrakt narxlari bilan tanishing.",
    univ_found: "Topilgan:",
    univ_units: "ta OTM",
    univ_search_placeholder: "OTM nomi, yo'nalish yoki kod bo'yicha qidiruv...",
    filter_all_regions: "Barcha viloyatlar (O'zbekiston)",
        filter_mode_all: "Barcha ta'lim shakllari",
    filter_mode_kunduzgi: "Kunduzgi ta'lim",
    filter_mode_masofaviy: "🌐 Masofaviy ta'lim (Online)",
    filter_mode_sirtqi: "Sirtqi ta'lim",
    filter_mode_kechki: "Kechki ta'lim",
    prog_tab_distance: "Masofaviy (Online)",
    badge_distance_available: "Masofaviy bor",
    filter_all_types: "Barcha turlari",
    filter_gov: "Davlat OTM",
    filter_intl: "Xalqaro filial",
    filter_private: "Nodavlat / Xususiy",
    sort_score_desc: "Ball: Yuqoridan pastga",
    sort_score_asc: "Ball: Pastdan yuqoriga",
    sort_price_asc: "Kontrakt narxi arzonroq",
    univ_no_results: "Mos OTM topilmadi",
    univ_no_results_desc: "Qidiruv so'zini o'zgartiring yoki filtrlarni tozalang",
    univ_reset_filters: "Filtrlarni tozalash",
    card_min_grant: "Min. Grant balli:",
    card_min_contract: "Min. Kontrakt balli:",
    card_avg_cost: "O'rtacha yillik kontrakt:",
    card_details_btn: "Batafsil ma'lumot",
    card_test_btn: "Ballni sinash",

    // Privileges Section
    priv_badge: "Abituriyent Qo'llanmasi",
    priv_title: "Imtiyozlar va Maxsus Kvotalar",
    priv_desc: "O'zbekiston Respublikasi qonunchiligiga muvofiq abituriyentlarga beriladigan rasmiy imtiyozlar tizimi.",
    priv_card1_title: "Chet Tili Sertifikatlari",
    priv_card1_desc: "IELTS (5.5+), CEFR B2 yoki C1 darajadagi milliy yoki xalqaro sertifikat egalariga chet tili fanidan maksimal ball taqdim etiladi.",
    priv_card1_val: "63.0 / 93.0 ball (100%)",
    priv_card1_lbl: "Maksimal ball:",
    priv_card2_title: "Xotin-qizlar Granti",
    priv_card2_desc: "Oila va xotin-qizlar qo'mitasi tavsiyanomasiga ega bo'lgan ehtiyojmand oilalar qizlari uchun ajratilgan 4% li alohida davlat granti.",
    priv_card2_val: "2,000 o'rin",
    priv_card2_lbl: "Respublika kvotasi:",
    priv_card3_title: "Harbiy Xizmat Imtiyozi",
    priv_card3_desc: "Muddatli harbiy xizmatni o'tab, qism qo'mondonligining tavsiyanomasiga ega bo'lganlarga to'plagan ballining 50 foizi miqdorida qo'shimcha ball beriladi.",
    priv_card3_val: "+50% ko'paytma",
    priv_card3_lbl: "Imtiyoz formati:",
    priv_card4_title: "Olimpiada G'oliblari",
    priv_card4_desc: "Xalqaro va Respublika asosiy fan olimpiadalarining 1-3 o'rin g'oliblari belgilangan OTMlarga imtihonsiz davlat granti asosida qabul qilinadi.",
    priv_card4_val: "100% Imtihonsiz",
    priv_card4_lbl: "Qabul shakli:",

    // Roadmap Section
    road_badge: "Muhim Muddatlar",
    road_title: "Abituriyent 2027/2028 Yo'l Xaritasi",
    road_desc: "Ro'yxatdan o'tishdan tortib talabalik guvohnomasini qo'lga kiritishgacha bo'lgan qadamlar.",
    road_step1_badge: "1-BOSQICH (5-iyun — 25-iyun)",
    road_step1_title: "Onlayn Ro'yxatdan O'tish",
    road_step1_desc: "my.uzbmb.uz orqali shaxsiy ma'lumotlar, fanlar majmuasi va test topshirish hududini tanlash.",
    road_step2_badge: "2-BOSQICH (Iyul oyi)",
    road_step2_title: "DTM Test Sinovlari",
    road_step2_desc: "Katta pavilyonlarda 5 ta fan (3 ta majburiy, 2 ta mutaxassislik) bo'yicha test sinovlari. Ertasiga ball e'lon qilinadi.",
    road_step3_badge: "3-BOSQICH (Avgust boshi)",
    road_step3_title: "5 ta OTMni Tanlash",
    road_step3_desc: "Test ballari ma'lum bo'lgandan so'ng, natijaga qarab 5 tagacha OTM va ta'lim shakli (kunduzgi, sirtqi, kechki) tanlanadi.",
    road_step4_badge: "4-BOSQICH (Avgust o'rtasi)",
    road_step4_title: "YAKUNIY MANDAT",
    road_step4_desc: "Davlat qabul komissiyasi tomonidan mandat natijalari e'lon qilinadi. Talabalikka tavsiya etilganlar ro'yxati chiqadi.",

    // Drawer & Modals
    saved_drawer_title: "Tanlangan OTMlar",
    saved_clear_btn: "Barchasini tozalash",
    saved_calc_btn: "Ushbu OTMlar bo'yicha ballni tekshirish",
    univ_modal_close: "Yopish",
    univ_modal_calc: "Ballni hisoblashda ko'rish",

    // Auth Modal
    auth_portal_title: "Abituriyent Portali",
    auth_portal_sub: "Tizim imkoniyatlaridan to'liq foydalaning",
    tab_login: "Kirish",
    tab_register: "Ro'yxatdan o'tish",
    login_phone_label: "Login:",
    login_pass_label: "Parol:",
    login_remember: "Eslab qolish",
    login_forgot: "Parolni unutdingizmi?",
    login_btn: "Tizimga kirish",
    login_no_acc: "Akkountingiz yo'qmi?",
    login_reg_link: "Hoziroq ro'yxatdan o'ting",
    reg_name_label: "To'liq ism-sharifingiz (F.I.Sh):",
    reg_phone_label: "Login (foydalanuvchi nomi):",
    reg_region_label: "Viloyatingiz:",
    reg_target_label: "Maqsad qilgan ta'lim yo'nalishingiz:",
    reg_pass_label: "Yangi parol:",
    reg_terms: "Foydalanish shartlari va shaxsiy ma'lumotlarni qayta ishlashga roziman",
    reg_btn: "Abituriyent sifatida ro'yxatdan o'tish",
    reg_has_acc: "Allaqachon akkountingiz bormi?",
    reg_login_link: "Tizimga kiring",

    // Profile Edit Modal
    edit_profile_title: "Profilni Tahrirlash",
    edit_profile_sub: "Abituriyent kabineti",
    edit_fullname_label: "To'liq ism-sharifingiz (F.I.Sh):",
    edit_phone_label: "Login:",
    edit_region_label: "Viloyatingiz:",
    edit_target_label: "Maqsadli yo'nalish:",
    edit_score_label: "Shaxsiy DTM test balli:",
    edit_logout_btn: "Chiqish",
    edit_cancel_btn: "Bekor qilish",
    edit_save_btn: "Saqlash",

    // Official Subject Clusters
    subj_all: "Barcha yo'nalishlar va fanlar majmuasi (Barcha OTMlar)",
    subj_math_physics: "Matematika va Fizika (IT, Dasturlash, Muhandislik, Qurilish)",
    subj_bio_chem: "Biologiya va Kimyo (Tibbiyot, Stomatologiya, Farmatsevtika)",
    subj_math_foreign: "Matematika va Chet tili (Iqtisodiyot, Moliya, Bank, Biznes)",
    subj_history_law: "Tarix va Huquq (Yurisprudensiya, Sud ekspertizasi, Davlat boshqaruvi)",
    subj_history_foreign: "Tarix va Chet tili (Xalqaro munosabatlar, Jahon siyosati, Turizm)",
    subj_lang_foreign: "Ona tili va Chet tili (Filologiya, Lingvistika, Tarjima nazariyasi)",
    subj_lang_history: "Ona tili va Tarix (O'zbek filologiyasi, Jurnalistika, Tarix)",
    subj_chem_physics: "Kimyo va Fizika (Kimyoviy texnologiya, Metallurgiya, Neft-gaz)",
    subj_math_geo: "Matematika va Geografiya (Geodeziya, Kartografiya, Kadastr, Geologiya)",
    subj_bio_lang: "Biologiya va Ona tili (Qishloq xo'jaligi, Agronomiya, Zooinjeneriya)",
    subj_creative_arts: "Kasbiy / Ijodiy imtihon (Arxitektura, Tasviriy san'at, Dizayn, Sport)",
    subj_pedagogy_math: "Matematika va Pedagogika (Matematika & Informatika o'qitish)",
    subj_pedagogy_lang: "Ona tili va Pedagogika (Boshlang'ich va maktabgacha ta'lim)",

    // Target Specializations / Fields
    dir_it: "Axborot texnologiyalari, Dasturlash & AI",
    dir_med: "Tibbiyot, Davolash ishi & Farmatsiya",
    dir_economy: "Iqtisodiyot, Moliya, Bank ishi & Biznes",
    dir_law: "Yurisprudensiya, Sud & Davlat boshqaruvi",
    dir_engineering: "Muhandislik, Neft-gaz, Energetika & Texnika",
    dir_languages: "Xorijiy tillar, Filologiya & Tarjima",
    dir_pedagogy: "Pedagogika, Boshlang'ich & Maktabgacha ta'lim",
    dir_international: "Xalqaro munosabatlar & Diplomatiya",
    dir_architecture: "Arxitektura, Qurilish & Dizayn",
    dir_journalism: "Jurnalistika, Media & PR kommunikatsiya",
    dir_agriculture: "Qishloq xo'jaligi, Agronomiya & Biotexnologiya",
    dir_chemistry_industry: "Kimyoviy texnologiya & Metallurgiya",
    dir_arts_sports: "San'at, Tasviriy ijod & Jismoniy tarbiya",
    dir_geodesy_cadastre: "Geodeziya, Kartografiya & Kadastr",
    dir_tourism_logistics: "Turizm, Mehmonxona & Xalqaro logistika",

    // Dynamic Prognosis Card UI
    prog_grant_chance: "Grant ehtimoli:",
    prog_contract_chance: "Kontrakt ehtimoli:",
    prog_cutoff_grant: "Grant o'tish:",
    prog_cutoff_contract: "Kontrakt o'tish:",
    prog_high_chance: "Yuqori imkoniyat",
    prog_avg_chance: "O'rtacha imkoniyat",
    prog_guaranteed_chance: "Deyarli kafolatlangan",
    prog_risky_chance: "Qaltis",
    prog_status_grant: "Davlat Granti Imkoniyati Yuqori",
    prog_status_contract: "Kontrakt Kafolatlangan",
    prog_status_super: "Tabaqalashtirilgan / Ikkinchi bosqich",
    prog_status_low: "Minimal chegaradan past (56.7)",
    prog_no_univs: "Ushbu fanlar bloki bo'yicha namunaviy OTMlar tez kunda qo'shiladi.",

    // Footer
    footer_about: "O'zbekiston abituriyentlari va talabalari uchun eng ishonchli tahliliy raqamli kompas. Oliy ta'limga kirish imkoniyatingizni oldindan aniqlang va strategik to'g'ri tanlov qiling.",
    footer_pages: "Sahifalar",
    footer_sources: "Rasmiy Manbalar",
    footer_news_title: "Qabul yangiliklaridan xabardor bo'ling",
    footer_news_desc: "DTM kvotalari, yangi o'tish ballari va qabul o'zgarishlari haqida birinchilardan bo'lib e-mail orqali xabar oling.",
    footer_news_placeholder: "Sizning elektron pochtangiz...",
    footer_subscribe_btn: "Obuna",
    footer_copy: "© 2026 StudentCompass. Barcha huquqlar himoyalangan. O'zbekiston Oliy ta'lim tizimi tahliliy portali."
  },

  ru: {
    // Navigation
    nav_home: "Главная",
    nav_prognosis: "Прогноз баллов",
    nav_universities: "База вузов",
    nav_privileges: "Льготы",
    nav_roadmap: "Приём 2027",
    nav_tests: "Блок-тесты",
    nav_centers: "Центры",
    nav_saved: "Сохранённые вузы",
    nav_login: "Войти в кабинет",
    nav_profile_edit: "Редактировать профиль",
    nav_logout: "Выйти",
    live_badge: "Итоги приёма 2026 года • База 2027/2028",

    // Hero Section
    hero_title_1: "Самый точный и объективный",
    hero_title_gradient: "маршрут к студенческой",
    hero_title_2: "жизни",
    hero_desc: "База всех государственных и частных вузов Узбекистана, аналитика проходных баллов прошлых лет и умное математическое прогнозирование шансов на грант и контракт по баллам ББА (ГЦТ).",
    hero_cta_calc: "Рассчитать и проверить шансы",
    hero_cta_explore: "Каталог вузов",
    metric_univs: "Вузов в базе",
    metric_accuracy: "Направлений и квот",
    metric_users: "Шкала ББА (ГЦТ)",

    // Hero Widget Card
    mock_univ_name: "Национальный Университет Узбекистана",
    mock_direction: "Информационная безопасность (Дневное)",
    mock_chance_grant: "Шанс на грант: 85%",
    mock_sim_score: "Балл симуляции:",
    mock_quota_grant: "Государственный грант (Квота: 25)",
    mock_quota_contract: "Платный контракт (Квота: 75)",
    mock_high: "Высокий (85%)",
    mock_guaranteed: "Гарантирован (99%)",
    mock_min_grant: "Проходной грант 2026:",
    mock_min_contract: "Проходной контракт 2026:",
    mock_agency_note: "Обновляется в реальном времени на основе официальной статистической модели ББА.",

    // Smart Prognosis Section
    prog_badge: "Искусственный Интеллект и Статистика",
    prog_title: "Умный Прогноз Баллов",
    prog_desc: "Выберите блок предметов, введите ваши баллы за тесты и мгновенно узнайте шансы на поступление в топ-вузы Узбекистана.",
    prog_step1_label: "1. Выберите комплекс предметов:",
    prog_step2_label: "2. Набранный / Ожидаемый балл:",
    prog_step3_label: "3. Имеющиеся льготы или сертификаты:",
    prog_priv_ielts_title: "Сертификат по иностранному языку (C1 / B2 / IELTS)",
    prog_priv_ielts_desc: "Автоматически начисляется 100% максимальный балл (63.0 или 93.0) за блок ин. языка",
    prog_priv_army_title: "Рекомендация воинской части",
    prog_priv_army_desc: "+50% дополнительных баллов к набранному тестовому результату",
    prog_effective_score: "Эффективный расчётный балл:",
    prog_status: "Статус:",
    prog_results_title: "Вероятности по университетам",
    prog_results_subtitle: "Анализ поступления в ведущие вузы по выбранному направлению",
    prog_results_stat: "Статистика: итоги 2026 года",
    prog_results_table_link: "Полный каталог вузов",
    prog_filter_all: "Все вузы",
    prog_filter_grant: "Грант (≥70%)",
    prog_filter_contract: "Контракт (≥80%)",
    prog_filter_my5: "Мои 5 вузов",
    prog_search_placeholder: "Поиск вуза (например: ТАТУ, НУУз)...",
    prog_region_all: "Все регионы",
    prog_my5_empty_title: "Топ-5 вузов пока не выбраны",
    prog_my5_empty_desc: "Как в системе ББА (ГЦТ), выберите до 5 целевых вузов кнопкой '+ В Топ-5' на карточке вуза.",
    prog_btn_add_my5: "+ В Топ-5",
    prog_btn_in_my5: "Выбрано",

    // Universities Section
    univ_badge: "Интерактивный Каталог",
    univ_title: "База Вузов и Направлений",
    univ_desc: "Проходные баллы на грант и контракт, квоты приёма и стоимость годового обучения.",
    univ_found: "Найдено:",
    univ_units: "вузов",
    univ_search_placeholder: "Поиск по названию вуза, коду или направлению...",
    filter_all_regions: "Все регионы (Узбекистан)",
    filter_all_types: "Все формы",
    filter_gov: "Государственный вуз",
    filter_intl: "Международный филиал",
    filter_private: "Негосударственный / Частный",
    sort_score_desc: "Баллы: по убыванию",
    sort_score_asc: "Баллы: по возрастанию",
    sort_price_asc: "Стоимость контракта: дешевле",
    univ_no_results: "Вузы не найдены",
    univ_no_results_desc: "Измените параметры поиска или сбросьте фильтры",
    univ_reset_filters: "Сбросить фильтры",
    card_min_grant: "Мин. балл гранта:",
    card_min_contract: "Мин. балл контракта:",
    card_avg_cost: "Средняя стоимость контракта:",
    card_details_btn: "Подробнее",
    card_test_btn: "Проверить балл",

    // Privileges Section
    priv_badge: "Справочник Абитуриента",
    priv_title: "Льготы и Специальные Квоты",
    priv_desc: "Официальная система государственных льгот для абитуриентов в соответствии с законодательством Республики Узбекистан.",
    priv_card1_title: "Сертификаты по ин. языкам",
    priv_card1_desc: "Обладателям сертификатов IELTS (5.5+), CEFR B2 или C1 начисляется максимальный балл за блок иностранного языка.",
    priv_card1_val: "63.0 / 93.0 балла (100%)",
    priv_card1_lbl: "Максимальный балл:",
    priv_card2_title: "Грант для девушек и женщин",
    priv_card2_desc: "Специальный 4% государственный грант для девушек из нуждающихся семей по рекомендации Комитета женщин.",
    priv_card2_val: "2,000 мест",
    priv_card2_lbl: "Республиканская квота:",
    priv_card3_title: "Льгота за воинскую службу",
    priv_card3_desc: "Прошедшим срочную военную службу с рекомендацией командования начисляется +50% к набранному баллу.",
    priv_card3_val: "+50% надбавка",
    priv_card3_lbl: "Формат льготы:",
    priv_card4_title: "Победители Олимпиад",
    priv_card4_desc: "Победители (1-3 места) международных и республиканских олимпиад зачисляются на грант без экзаменов.",
    priv_card4_val: "100% Без экзаменов",
    priv_card4_lbl: "Форма приёма:",

    // Roadmap Section
    road_badge: "Важные Сроки",
    road_title: "Дорожная Карта Абитуриента 2027/2028",
    road_desc: "Все этапы: от онлайн-регистрации на my.uzbmb.uz до получения студенческого билета.",
    road_step1_badge: "1 ЭТАП (5 июня — 25 июня)",
    road_step1_title: "Онлайн Регистрация",
    road_step1_desc: "Регистрация на my.uzbmb.uz: личные данные, комплекс предметов и регион тестирования.",
    road_step2_badge: "2 ЭТАП (Июль)",
    road_step2_title: "Тестовые Испытания ББА",
    road_step2_desc: "Тестирование по 5 предметам (3 обязательных, 2 профильных). Публикация баллов на следующий день.",
    road_step3_badge: "3 ЭТАП (Начало августа)",
    road_step3_title: "Выбор 5 вузов",
    road_step3_desc: "После объявления результатов тестов абитуриенты выбирают до 5 вузов и формы обучения.",
    road_step4_badge: "4 ЭТАП (Середина августа)",
    road_step4_title: "ИТОГОВЫЙ МАНДАТ",
    road_step4_desc: "Госкомиссия объявляет итоговые списки рекомендованных к зачислению студентов.",

    // Drawer & Modals
    saved_drawer_title: "Сохранённые вузы",
    saved_clear_btn: "Очистить все",
    saved_calc_btn: "Проверить шансы по этим вузам",
    univ_modal_close: "Закрыть",
    univ_modal_calc: "Рассчитать шансы",

    // Auth Modal
    auth_portal_title: "Портал Абитуриента",
    auth_portal_sub: "Используйте все возможности системы",
    tab_login: "Вход",
    tab_register: "Регистрация",
    login_phone_label: "Логин:",
    login_pass_label: "Пароль:",
    login_remember: "Запомнить меня",
    login_forgot: "Забыли пароль?",
    login_btn: "Войти в систему",
    login_no_acc: "Нет аккаунта?",
    login_reg_link: "Зарегистрируйтесь прямо сейчас",
    reg_name_label: "Полное имя (Ф.И.О.):",
    reg_phone_label: "Логин (имя пользователя):",
    reg_region_label: "Ваш регион:",
    reg_target_label: "Целевое направление обучения:",
    reg_pass_label: "Новый пароль:",
    reg_terms: "Согласен с условиями использования и обработки данных",
    reg_btn: "Зарегистрироваться как абитуриент",
    reg_has_acc: "Уже есть аккаунт?",
    reg_login_link: "Войдите",

    // Profile Edit Modal
    edit_profile_title: "Редактировать Профиль",
    edit_profile_sub: "Кабинет абитуриента",
    edit_fullname_label: "Полное имя (Ф.И.О.):",
    edit_phone_label: "Логин:",
    edit_region_label: "Ваш регион:",
    edit_target_label: "Целевое направление:",
    edit_score_label: "Личный балл ББА:",
    edit_logout_btn: "Выйти",
    edit_cancel_btn: "Отмена",
    edit_save_btn: "Сохранить",

    // Official Subject Clusters
    subj_all: "Все направления и комплекс предметов (Все вузы)",
    subj_math_physics: "Математика и Физика (IT, Программирование, Инженерия, Строительство)",
    subj_bio_chem: "Биология и Химия (Медицина, Стоматология, Фармация)",
    subj_math_foreign: "Математика и Ин. язык (Экономика, Финансы, Банки, Бизнес)",
    subj_history_law: "История и Право (Юриспруденция, Судэкспертиза, Госуправление)",
    subj_history_foreign: "История и Ин. язык (Международные отношения, Востоковедение)",
    subj_lang_foreign: "Родной язык и Ин. язык (Филология, Лингвистика, Перевод)",
    subj_lang_history: "Родной язык и История (Узбекская филология, Журналистика, История)",
    subj_chem_physics: "Химия и Физика (Химическая технология, Металлургия, Нефтегаз)",
    subj_math_geo: "Математика и География (Геодезия, Картография, Кадастр, Геология)",
    subj_bio_lang: "Биология и Родной язык (Сельское хозяйство, Агрономия, Зооинженерия)",
    subj_creative_arts: "Творческий / Проф. экзамен (Архитектура, Искусство, Дизайн, Спорт)",
    subj_pedagogy_math: "Математика и Педагогика (Преподавание математики и информатики)",
    subj_pedagogy_lang: "Родной язык и Педагогика (Начальное и дошкольное образование)",

    // Target Specializations / Fields
    dir_it: "Информационные технологии, Программирование и ИИ",
    dir_med: "Медицина, Лечебное дело и Фармация",
    dir_economy: "Экономика, Финансы, Банковское дело и Бизнес",
    dir_law: "Юриспруденция, Судэкспертиза и Госуправление",
    dir_engineering: "Инженерия, Нефтегаз, Энергетика и Техника",
    dir_languages: "Иностранные языки, Филология и Перевод",
    dir_pedagogy: "Педагогика, Начальное и Дошкольное образование",
    dir_international: "Международные отношения и Дипломатия",
    dir_architecture: "Архитектура, Строительство и Дизайн",
    dir_journalism: "Журналистика, Масс-медиа и PR-коммуникации",
    dir_agriculture: "Сельское хозяйство, Агрономия и Биотехнологии",
    dir_chemistry_industry: "Химические технологии и Металлургия",
    dir_arts_sports: "Искусство, Дизайн и Физическая культура",
    dir_geodesy_cadastre: "Геодезия, Картография и Кадастр",
    dir_tourism_logistics: "Туризм, Гостиничный бизнес и Международная логистика",

    // Dynamic Prognosis Card UI
    prog_grant_chance: "Шанс на грант:",
    prog_contract_chance: "Шанс на контракт:",
    prog_cutoff_grant: "Проходной грант:",
    prog_cutoff_contract: "Проходной контракт:",
    prog_high_chance: "Высокий шанс",
    prog_avg_chance: "Средний шанс",
    prog_guaranteed_chance: "Практически гарантирован",
    prog_risky_chance: "Рискованно",
    prog_status_grant: "Высокий шанс на государственный грант",
    prog_status_contract: "Контракт гарантирован",
    prog_status_super: "Дифференцированный контракт / 2-й этап",
    prog_status_low: "Ниже минимального порога (56.7)",
    prog_no_univs: "Вузы по данному комплексу предметов скоро будут добавлены.",

    // Footer
    footer_about: "Самый надежный цифровой компас для абитуриентов и студентов Узбекистана. Оцените свои шансы заранее и сделайте стратегически верный выбор.",
    footer_pages: "Страницы",
    footer_sources: "Официальные Источники",
    footer_news_title: "Будьте в курсе новостей приёма",
    footer_news_desc: "Получайте первыми уведомления о квотах, проходных баллах и изменениях правил приёма по e-mail.",
    footer_news_placeholder: "Ваш адрес электронной почты...",
    footer_subscribe_btn: "Подписаться",
    footer_copy: "© 2026 StudentCompass. Все права защищены. Аналитический портал высшего образования Узбекистана."
  },

  en: {
    // Navigation
    nav_home: "Home",
    nav_prognosis: "Score Predictor",
    nav_universities: "Universities",
    nav_privileges: "Privileges",
    nav_roadmap: "Admissions 2027",
    nav_tests: "Mock Tests",
    nav_centers: "Centers",
    nav_saved: "Saved Universities",
    nav_login: "Student Portal",
    nav_profile_edit: "Edit Profile",
    nav_logout: "Logout",
    live_badge: "2026 Admission Results • 2027/2028 Database",

    // Hero Section
    hero_title_1: "The clearest and most objective",
    hero_title_gradient: "pathway to your university",
    hero_title_2: "journey",
    hero_desc: "A comprehensive database of all public and private universities in Uzbekistan, historical cutoff score analytics, and mathematical AI prediction for state grants and tuition contracts.",
    hero_cta_calc: "Calculate & Check Scores",
    hero_cta_explore: "Explore Universities",
    metric_univs: "Verified Universities",
    metric_accuracy: "Majors & Programs",
    metric_users: "Official DTM Scale",

    // Hero Widget Card
    mock_univ_name: "National University of Uzbekistan",
    mock_direction: "Cybersecurity & InfoSec (Full-time)",
    mock_chance_grant: "State Grant Chance: 85%",
    mock_sim_score: "Simulation Score:",
    mock_quota_grant: "State Grant (Quota: 25)",
    mock_quota_contract: "Tuition Contract (Quota: 75)",
    mock_high: "High (85%)",
    mock_guaranteed: "Guaranteed (99%)",
    mock_min_grant: "2026 Grant Cutoff:",
    mock_min_contract: "2026 Contract Cutoff:",
    mock_agency_note: "Updated in real-time based on the official Agency for Knowledge Assessment statistical model.",

    // Smart Prognosis Section
    prog_badge: "Artificial Intelligence & Analytics",
    prog_title: "Smart Score Prognosis",
    prog_desc: "Select your examination subject cluster, enter your test score, and instantly visualize admission probabilities across top Uzbek universities.",
    prog_step1_label: "1. Select examination subject block:",
    prog_step2_label: "2. Achieved or anticipated test score:",
    prog_step3_label: "3. Available privilege or certificate:",
    prog_priv_ielts_title: "International Language Certificate (IELTS / CEFR)",
    prog_priv_ielts_desc: "Maximum 100% score (63.0 or 93.0) automatically granted for the foreign language block",
    prog_priv_army_title: "Military Command Recommendation",
    prog_priv_army_desc: "+50% additional bonus multiplier applied to the total score",
    prog_effective_score: "Effective Computed Score:",
    prog_status: "Status:",
    prog_results_title: "Probabilities by University",
    prog_results_subtitle: "Admission cutoff analysis for prestigious universities in your specialization",
    prog_results_stat: "Statistics: 2026 results",
    prog_results_table_link: "Full Universities Directory",
    prog_filter_all: "All Universities",
    prog_filter_grant: "Grant (≥70%)",
    prog_filter_contract: "Contract (≥80%)",
    prog_filter_my5: "My Top 5 Universities",
    prog_search_placeholder: "Search university (e.g. TATU, NUUz)...",
    prog_region_all: "All regions",
    prog_my5_empty_title: "No Target Universities Chosen Yet",
    prog_my5_empty_desc: "Just like the official DTM procedure, select up to 5 target universities using the '+ Add to Top 5' button.",
    prog_btn_add_my5: "+ Add to Top 5",
    prog_btn_in_my5: "Selected",

    // Universities Section
    univ_badge: "Interactive Directory",
    univ_title: "Universities and Majors Directory",
    univ_desc: "Explore state grant and contract cutoff scores, admission quotas, and annual tuition fees.",
    univ_found: "Found:",
    univ_units: "institutions",
    univ_search_placeholder: "Search by university name, major, or code...",
    filter_all_regions: "All Regions (Uzbekistan)",
    filter_all_types: "All Institution Types",
    filter_gov: "Public University",
    filter_intl: "International Branch",
    filter_private: "Private Institution",
    sort_score_desc: "Cutoff Score: High to Low",
    sort_score_asc: "Cutoff Score: Low to High",
    sort_price_asc: "Tuition Fee: Lowest first",
    univ_no_results: "No universities matched your criteria",
    univ_no_results_desc: "Try modifying your search term or clearing the filters",
    univ_reset_filters: "Clear Filters",
    card_min_grant: "Min. Grant Cutoff:",
    card_min_contract: "Min. Contract Cutoff:",
    card_avg_cost: "Avg. Annual Tuition:",
    card_details_btn: "Detailed View",
    card_test_btn: "Simulate Score",

    // Privileges Section
    priv_badge: "Student Handbook",
    priv_title: "Privileges and Quota Guidelines",
    priv_desc: "Official statutory admission quotas and privileges under the legislation of the Republic of Uzbekistan.",
    priv_card1_title: "Language Certificates",
    priv_card1_desc: "Holders of IELTS (5.5+), CEFR B2, or C1 certificates receive maximum score for the foreign language block.",
    priv_card1_val: "63.0 / 93.0 score (100%)",
    priv_card1_lbl: "Maximum score:",
    priv_card2_title: "Women's State Grant",
    priv_card2_desc: "Special 4% state grant for girls from families in need recommended by the Women's Committee.",
    priv_card2_val: "2,000 seats",
    priv_card2_lbl: "National quota:",
    priv_card3_title: "Military Service Bonus",
    priv_card3_desc: "Applicants with military command recommendations receive an extra +50% multiplier on top of their test score.",
    priv_card3_val: "+50% bonus",
    priv_card3_lbl: "Privilege format:",
    priv_card4_title: "Olympiad Winners",
    priv_card4_desc: "1st-3rd place winners of international and national Olympiads are admitted without exams on a full grant.",
    priv_card4_val: "100% No exam",
    priv_card4_lbl: "Admission mode:",

    // Roadmap Section
    road_badge: "Crucial Deadlines",
    road_title: "Admissions 2027/2028 Strategic Roadmap",
    road_desc: "Every milestone from online registration on my.uzbmb.uz to receiving your student ID card.",
    road_step1_badge: "STAGE 1 (June 5 — June 25)",
    road_step1_title: "Online Registration",
    road_step1_desc: "Registration via my.uzbmb.uz: personal data, subject clusters, and test center location.",
    road_step2_badge: "STAGE 2 (July)",
    road_step2_title: "Testing Sessions",
    road_step2_desc: "Testing across 5 subjects in test pavilions. Score announced the next day.",
    road_step3_badge: "STAGE 3 (Early August)",
    road_step3_title: "Selection of 5 Universities",
    road_step3_desc: "After test scores are released, choose up to 5 universities and modes of study.",
    road_step4_badge: "STAGE 4 (Mid August)",
    road_step4_title: "FINAL MANDATE",
    road_step4_desc: "State admissions commission publishes final admittance mandates and admitted candidate rosters.",

    // Drawer & Modals
    saved_drawer_title: "Saved Universities",
    saved_clear_btn: "Clear All",
    saved_calc_btn: "Check scores for these universities",
    univ_modal_close: "Close",
    univ_modal_calc: "Calculate Odds",

    // Auth Modal
    auth_portal_title: "Applicant Portal",
    auth_portal_sub: "Access all platform features",
    tab_login: "Sign In",
    tab_register: "Sign Up",
    login_phone_label: "Username / Login:",
    login_pass_label: "Password:",
    login_remember: "Remember me",
    login_forgot: "Forgot password?",
    login_btn: "Sign In",
    login_no_acc: "Don't have an account?",
    login_reg_link: "Register right now",
    reg_name_label: "Full Name (F.I.Sh):",
    reg_phone_label: "Username / Login:",
    reg_region_label: "Your Region:",
    reg_target_label: "Target Field of Study:",
    reg_pass_label: "New Password:",
    reg_terms: "I agree to the Terms of Service and Privacy Policy",
    reg_btn: "Register as an Applicant",
    reg_has_acc: "Already have an account?",
    reg_login_link: "Sign In",

    // Profile Edit Modal
    edit_profile_title: "Edit Profile",
    edit_profile_sub: "Applicant portal",
    edit_fullname_label: "Full Name (F.I.Sh):",
    edit_phone_label: "Username / Login:",
    edit_region_label: "Your Region:",
    edit_target_label: "Target Specialization:",
    edit_score_label: "Personal Test Score:",
    edit_logout_btn: "Logout",
    edit_cancel_btn: "Cancel",
    edit_save_btn: "Save Changes",

    // Official Subject Clusters
    subj_all: "All directions and subject blocks (All universities)",
    subj_math_physics: "Mathematics & Physics (IT, Software, Engineering, Construction)",
    subj_bio_chem: "Biology & Chemistry (Medicine, Dentistry, Pharmacy)",
    subj_math_foreign: "Mathematics & Foreign Language (Economics, Finance, Banking, Business)",
    subj_history_law: "History & Law (Jurisprudence, Forensic, Public Administration)",
    subj_history_foreign: "History & Foreign Language (International Relations, Diplomacy, Tourism)",
    subj_lang_foreign: "Native Language & Foreign Language (Philology, Linguistics, Translation)",
    subj_lang_history: "Native Language & History (Uzbek Philology, Journalism, History)",
    subj_chem_physics: "Chemistry & Physics (Chemical Technology, Metallurgy, Oil & Gas)",
    subj_math_geo: "Mathematics & Geography (Geodesy, Cartography, Cadastre, Geology)",
    subj_bio_lang: "Biology & Native Language (Agriculture, Agronomy, Bioengineering)",
    subj_creative_arts: "Creative / Practical Examination (Architecture, Arts, Design, Sports)",
    subj_pedagogy_math: "Mathematics & Pedagogy (Math & CS Teaching Methodology)",
    subj_pedagogy_lang: "Native Language & Pedagogy (Primary & Preschool Education)",

    // Target Specializations / Fields
    dir_it: "Information Technology, Software & AI",
    dir_med: "Medicine, Healthcare & Pharmacy",
    dir_economy: "Economics, Finance, Banking & Business",
    dir_law: "Jurisprudence, Legal Studies & Public Administration",
    dir_engineering: "Engineering, Oil & Gas, Energy & Technology",
    dir_languages: "Foreign Languages, Philology & Translation",
    dir_pedagogy: "Pedagogy, Primary & Early Childhood Education",
    dir_international: "International Relations & Diplomacy",
    dir_architecture: "Architecture, Civil Engineering & Design",
    dir_journalism: "Journalism, Mass Media & PR Communications",
    dir_agriculture: "Agriculture, Agronomy & Biotechnology",
    dir_chemistry_industry: "Chemical Engineering & Metallurgy",
    dir_arts_sports: "Visual Arts, Design, Culture & Sports",
    dir_geodesy_cadastre: "Geodesy, Cartography, Cadastre & Geology",
    dir_tourism_logistics: "Tourism, Hospitality & International Logistics",

    // Dynamic Prognosis Card UI
    prog_grant_chance: "Grant Probability:",
    prog_contract_chance: "Contract Probability:",
    prog_cutoff_grant: "Grant Cutoff:",
    prog_cutoff_contract: "Contract Cutoff:",
    prog_high_chance: "High Chance",
    prog_avg_chance: "Moderate Chance",
    prog_guaranteed_chance: "Virtually Guaranteed",
    prog_risky_chance: "Challenging",
    prog_status_grant: "High State Grant Probability",
    prog_status_contract: "Contract Admission Guaranteed",
    prog_status_super: "Tiered Super-Contract / Second Round",
    prog_status_low: "Below Minimum Threshold (56.7)",
    prog_no_univs: "Universities for this subject cluster will be listed soon.",

    // Footer
    footer_about: "The most trusted digital navigator for Uzbek applicants and students. Forecast your university admission chances and make the smartest strategic choice.",
    footer_pages: "Navigation",
    footer_sources: "Official Portals",
    footer_news_title: "Stay updated on admission news",
    footer_news_desc: "Be the first to receive notifications regarding quotas, cutoff shifts, and regulatory updates.",
    footer_news_placeholder: "Your email address...",
    footer_subscribe_btn: "Subscribe",
    footer_copy: "© 2026 StudentCompass. All rights reserved. Analytical Higher Education Portal of Uzbekistan."
  }
};

let currentLang = localStorage.getItem('sc_lang') || 'uz';

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('sc_lang', lang);

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Translate all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      el.innerText = TRANSLATIONS[lang][key];
    }
  });

  // Translate all input placeholders with data-i18n-placeholder attribute
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (TRANSLATIONS[lang][key]) {
      el.placeholder = TRANSLATIONS[lang][key];
    }
  });

  // Update language switcher UI buttons
  ['uz', 'ru', 'en'].forEach(l => {
    const btn = document.getElementById(`langBtn_${l}`);
    if (btn) {
      if (l === lang) {
        btn.className = "px-2.5 py-1 text-xs font-bold rounded-lg bg-brand-indigo text-white shadow-sm transition-all cursor-pointer";
      } else {
        btn.className = "px-2.5 py-1 text-xs font-medium rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer";
      }
    }
  });

  // Sync select dropdown if present
  const langSelect = document.getElementById('langSelect');
  if (langSelect && langSelect.value !== lang) {
    langSelect.value = lang;
  }

  if (window.renderAuthUI) window.renderAuthUI();
  if (window.filterUniversities) window.filterUniversities();
  if (window.calculatePrognosis) window.calculatePrognosis();
}
window.setLanguage = setLanguage;
window.changeLanguage = setLanguage;

window.getTranslation = function(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
};

// Auto-run on load
document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
});

