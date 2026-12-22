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
    filter_mode_all: "Все формы обучения",
    filter_mode_kunduzgi: "Дневное обучение",
    filter_mode_masofaviy: "🌐 Дистанционное обучение (Online)",
    filter_mode_sirtqi: "Заочное обучение",
    filter_mode_kechki: "Вечернее обучение",
    prog_tab_distance: "Дистанционно (Online)",
    badge_distance_available: "Есть дистанционное",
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
    filter_mode_all: "All study modes",
    filter_mode_kunduzgi: "Full-time",
    filter_mode_masofaviy: "🌐 Distance learning (Online)",
    filter_mode_sirtqi: "Part-time / Extramural",
    filter_mode_kechki: "Evening classes",
    prog_tab_distance: "Distance (Online)",
    badge_distance_available: "Distance available",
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

/* ==================== FULL-SITE PHRASE DICTIONARY (UZ -> RU / EN) ==================== */
const PHRASE_DICT = {
  // Navbar, Auth, Common
  "Qabul Navigatsiyasi": { ru: "Навигация абитуриента", en: "Admissions Navigator" },
  "Saqlangan 5 ta OTM": { ru: "Сохранённые 5 вузов", en: "Saved 5 Universities" },
  "Kabinetga kirish": { ru: "Войти в кабинет", en: "Student Portal" },
  "Chiqish": { ru: "Выйти", en: "Logout" },
  "Bekor qilish": { ru: "Отмена", en: "Cancel" },
  "Saqlash": { ru: "Сохранить", en: "Save" },
  "Yopish": { ru: "Закрыть", en: "Close" },
  "Barchasi": { ru: "Все", en: "All" },
  "Tozalash": { ru: "Очистить", en: "Clear" },
  "Batafsil →": { ru: "Подробнее →", en: "Details →" },
  "Ko'rish →": { ru: "Смотреть →", en: "View →" },
  "Yo'nalishlar": { ru: "Направления", en: "Majors" },
  "Ariza yuborish": { ru: "Подать заявку", en: "Apply Now" },
  "Muvaffaqiyatli!": { ru: "Успешно!", en: "Success!" },
  "Muvaffaqiyatli": { ru: "Успешно", en: "Success" },
  "Amaliyot bajarildi.": { ru: "Действие выполнено.", en: "Action completed." },
  "Amal bajarildi": { ru: "Действие выполнено", en: "Action completed" },
  "Tizimga kirish": { ru: "Войти в систему", en: "Sign In" },
  "Tizimga kiring": { ru: "Войдите", en: "Sign In" },
  "Yangi hisob ochish": { ru: "Создать аккаунт", en: "Create Account" },
  "Ro'yxatdan o'ting": { ru: "Зарегистрироваться", en: "Sign Up" },
  "Eslab qolish": { ru: "Запомнить меня", en: "Remember me" },
  "Parolni unutdingizmi?": { ru: "Забыли пароль?", en: "Forgot password?" },
  "Login:": { ru: "Логин:", en: "Username:" },
  "Parol:": { ru: "Пароль:", en: "Password:" },
  "Yangi parol:": { ru: "Новый пароль:", en: "New password:" },
  "Yangi parolni tasdiqlang:": { ru: "Подтвердите новый пароль:", en: "Confirm new password:" },
  "Yangi parolni saqlash va tizimga kirish": { ru: "Сохранить пароль и войти", en: "Save password and sign in" },
  "Kirish oynasiga qaytish": { ru: "Вернуться ко входу", en: "Back to login" },
  "Loginingizni kiriting:": { ru: "Введите ваш логин:", en: "Enter your username:" },
  "Tekshirish": { ru: "Проверить", en: "Verify" },
  "Telegram orqali tezkor kirish & ro'yxatdan o'tish": { ru: "Быстрый вход и регистрация через Telegram", en: "Instant sign in & registration via Telegram" },
  "yoki quyidagi forma orqali": { ru: "или через форму ниже", en: "or via the form below" },
  "Saytdan to'liq foydalanish uchun avval ro'yxatdan o'ting": { ru: "Зарегистрируйтесь для полного доступа", en: "Register for full platform access" },
  "Profilni Tahrirlash": { ru: "Редактировать профиль", en: "Edit Profile" },
  "Abituriyent kabineti": { ru: "Кабинет абитуриента", en: "Applicant Portal" },
  "Maqsadli yo'nalish:": { ru: "Целевое направление:", en: "Target major:" },
  "Shaxsiy DTM test balli:": { ru: "Личный балл ББА:", en: "Personal exam score:" },
  "To'liq ism-sharifingiz (F.I.Sh):": { ru: "Полное имя (Ф.И.О.):", en: "Full Name:" },
  "Login (foydalanuvchi nomi):": { ru: "Логин (имя пользователя):", en: "Username:" },
  "Viloyatingiz:": { ru: "Ваш регион:", en: "Your region:" },
  "Maqsad qilgan ta'lim yo'nalishingiz:": { ru: "Целевое направление обучения:", en: "Target field of study:" },
  "Foydalanish shartlari va shaxsiy ma'lumotlarni qayta ishlashga roziman": { ru: "Согласен с условиями использования и обработки данных", en: "I agree to the Terms of Service and Privacy Policy" },
  "Abituriyent sifatida ro'yxatdan o'tish": { ru: "Зарегистрироваться как абитуриент", en: "Register as an applicant" },
  "Allaqachon akkountingiz bormi?": { ru: "Уже есть аккаунт?", en: "Already have an account?" },
  "Akkountingiz yo'qmi?": { ru: "Нет аккаунта?", en: "Don't have an account?" },
  "Asosiy": { ru: "Главная", en: "Home" },
  "Ball Prognozi": { ru: "Прогноз баллов", en: "Score Predictor" },
  "OTMlar Bazasi": { ru: "База вузов", en: "Universities" },
  "Imtiyozlar": { ru: "Льготы", en: "Privileges" },
  "Qabul 2027": { ru: "Приём 2027", en: "Admissions 2027" },
  "Maxfiylik": { ru: "Конфиденциальность", en: "Privacy" },
  "Maxfiylik siyosati": { ru: "Политика конфиденциальности", en: "Privacy Policy" },
  "Foydalanish shartlari": { ru: "Условия использования", en: "Terms of Service" },

  // Compass AI Widget
  "⚡ 5 ta OTM tanlab ber": { ru: "⚡ Подбери 5 вузов", en: "⚡ Pick 5 Universities" },
  "⚖️ TATU vs Inha": { ru: "⚖️ ТАТУ vs Инха", en: "⚖️ TATU vs Inha" },
  "🌐 Masofaviy OTMlar": { ru: "🌐 Дистанционные вузы", en: "🌐 Distance Universities" },
  "💰 Eng arzonlar": { ru: "💰 Самые дешёвые", en: "💰 Most Affordable" },
  "🎖️ IELTS bali": { ru: "🎖️ Баллы IELTS", en: "🎖️ IELTS Score" },
  "33 ta OTM & 2026-yilgi rasmiy ballar bazasi": { ru: "База 33 вузов и баллов 2026 года", en: "33 Universities & 2026 Official Cutoffs" },

  // Index Page Ecosystem & Monetization
  "Abituriyent Ekotizimi": { ru: "Экосистема Абитуриента", en: "Applicant Ecosystem" },
  "Har bir yo'nalish — alohida qulay sahifada": { ru: "Каждый инструмент — на отдельной удобной странице", en: "Every tool on its own dedicated page" },
  "Kalkulyator, 33 ta OTM katalogi, yil bo'yi blok testlar, imtiyozlar va o'quv markazlari alohida tezkor sahifalarga ajratilgan. Ro'yxatdan o'tmasdan ham erkin foydalaning!": {
    ru: "Калькулятор, каталог 33 вузов, круглогодичные блок-тесты, льготы и учебные центры разделены на быстрые страницы. Пользуйтесь свободно без регистрации!",
    en: "Score calculator, 33-university directory, year-round mock tests, privileges, and prep centers each have a fast dedicated page — free without forced sign-up!"
  },
  "Registratsiyasiz bepul": { ru: "Бесплатно без регистрации", en: "Free without sign-up" },
  "Smart Ball Prognozi & Sertifikatlar": { ru: "Умный Прогноз Баллов и Сертификаты", en: "Smart Score Predictor & Certificates" },
  "Test natijalari, IELTS/CEFR va Milliy sertifikatlarni kiriting — tizim 189 ballik shkalada grant va kontrakt ehtimolini hisoblab beradi.": {
    ru: "Введите результаты тестов, IELTS/CEFR и национальные сертификаты — система рассчитает шансы на грант и контракт по 189-балльной шкале.",
    en: "Enter your test scores, IELTS/CEFR, and national certificates to calculate grant and contract odds on the 189-point scale."
  },
  "Hisoblashni boshlash": { ru: "Начать расчёт", en: "Start Calculating" },
  "OTMlar va Yo'nalishlar Bazasi": { ru: "База Вузов и Направлений", en: "Universities & Majors Directory" },
  "Davlat, xalqaro filial va xususiy OTMlarning 2026-yilgi real o'tish ballari, kvotalari, kontrakt narxlari va 22 ta masofaviy OTM ro'yxati.": {
    ru: "Реальные проходные баллы 2026 года, квоты, цены контрактов государственных, международных и частных вузов, а также 22 дистанционных программ.",
    en: "2026 cutoff scores, quotas, and tuition fees for public, international, and private universities, plus 22 distance learning programs."
  },
  "Katalogni ochish": { ru: "Открыть каталог", en: "Open Directory" },
  "Yil bo'yi mashq": { ru: "Круглогодичная практика", en: "Year-round Practice" },
  "Onlayn Blok Testlar & Kunlik Mashq": { ru: "Онлайн Блок-тесты и Ежедневная Практика", en: "Online Mock Tests & Daily Practice" },
  "Har kunlik 5 ta sprint savol va fanlar majmuasi bo'yicha taymerli DTM blok testlari. Natijangizni darhol Ball Prognoziga yuboring!": {
    ru: "Ежедневный спринт из 5 вопросов и блок-тесты ГЦТ с таймером по профилям. Отправляйте результат сразу в Прогноз баллов!",
    en: "Daily 5-question sprint and timed UZBMB block exams across subject clusters. Send your score directly to the Predictor!"
  },
  "Test yechish": { ru: "Решать тесты", en: "Take Tests" },
  "Rasmiy Kvotalar": { ru: "Официальные Квоты", en: "Official Quotas" },
  "Imtiyozlar va Maxsus Kvotalar": { ru: "Льготы и Специальные Квоты", en: "Privileges & Special Quotas" },
  "Til (63/93 ball) va milliy sertifikatlar, Xotin-qizlar 4% granti, Harbiy tavsiyanoma (+50%), Olimpiada va nogironlik imtiyozlari qo'llanmasi.": {
    ru: "Справочник языковых (63/93 балла) и национальных сертификатов, 4% женского гранта, военной льготы (+50%), олимпиад и социальных квот.",
    en: "Guide to language (63/93 pts) & national certificates, 4% women's grant, military bonus (+50%), olympiads, and disability quotas."
  },
  "Imtiyozlarni ko'rish": { ru: "Смотреть льготы", en: "View Privileges" },
  "Abituriyent 2027/2028 Yo'l Xaritasi": { ru: "Дорожная карта Абитуриента 2027/2028", en: "Admissions 2027/2028 Roadmap" },
  "Ro'yxatdan o'tish (iyun), 189 ballik DTM test sinovlari (iyul), 5 ta OTM tanlash strategiyasi (avgust) va yakuniy mandat bosqichlari.": {
    ru: "Онлайн-регистрация (июнь), тесты на 189 баллов (июль), выбор 5 вузов (август) и итоговый мандат.",
    en: "Online registration (June), 189-point exam sessions (July), choosing 5 universities (August), and final mandate."
  },
  "Xaritani ko'rish": { ru: "Смотреть карту", en: "View Roadmap" },
  "Hamkorlar Katalogi": { ru: "Каталог Партнёров", en: "Partner Directory" },
  "O'quv Markazlari & TOP OTMlar": { ru: "Учебные Центры и ТОП-Вузы", en: "Prep Centers & Top Universities" },
  "Hududingizdagi eng kuchli tayyorlov markazlari, bepul sinov darslari, hamkor xususiy OTMlarga qabul va biznes hamkorlik imkoniyatlari.": {
    ru: "Лучшие учебные центры вашего региона, бесплатные пробные уроки, приём в партнёрские частные вузы и условия сотрудничества.",
    en: "Top prep centers in your region, free trial lessons, admission to partner private universities, and partnership packages."
  },
  "Markazlarni ko'rish": { ru: "Смотреть центры", en: "Explore Centers" },
  "⭐ Hamkor Xususiy va Xalqaro OTMlar (TOP Joylashuv)": { ru: "⭐ Партнёрские Частные и Международные Вузы (ТОП)", en: "⭐ Partner Private & International Universities (TOP)" },
  "Reklama joylashtirish →": { ru: "Разместить рекламу →", en: "Advertise here →" },
  "Kafolatlangan Qabul va Xalqaro Diplom": { ru: "Гарантированный Приём и Международный Диплом", en: "Guaranteed Admission & International Degree" },
  "Hamkor xususiy va xalqaro OTMlarga 2027/2028 qabuliga oldindan ariza yuborib, grant va kontrakt chegirmalaridan foydalaning.": {
    ru: "Отправьте предварительную заявку в партнёрские частные и международные вузы на приём 2027/2028 и получите скидки.",
    en: "Submit an early application to partner private and international universities for 2027/2028 and unlock tuition discounts."
  },
  "⚡ Compass PRO & Kunlik Mashq": { ru: "⚡ Compass PRO и Ежедневная Практика", en: "⚡ Compass PRO & Daily Practice" },
  "Chuqurlashtirilgan AI Strategiya": { ru: "Углублённая AI-Стратегия", en: "Deep AI Strategy" },
  "Ball Prognoziga o'tish": { ru: "Перейти к Прогнозу баллов", en: "Go to Score Predictor" },
  "Kunlik Test yechish": { ru: "Решать дневной тест", en: "Take Daily Test" },

  // Prognosis Page
  "Ball Prognozi & Sertifikatlar": { ru: "Прогноз Баллов и Сертификаты", en: "Score Predictor & Certificates" },
  "Smart Ball Prognostikasi va Sertifikatlar Tahlili": { ru: "Умный Прогноз Баллов и Анализ Сертификатов", en: "Smart Score Prognosis & Certificate Analyzer" },
  "Hisoblash modeli:": { ru: "Модель расчёта:", en: "Scoring model:" },
  "Umumiy ball bilan": { ru: "По общему баллу", en: "By total score" },
  "Fanlar & Sertifikatlar": { ru: "Предметы и Сертификаты", en: "Subjects & Certificates" },
  "To'plangan / Taxminiy DTM balli:": { ru: "Набранный / Ожидаемый балл ББА:", en: "Current / Expected DTM score:" },
  "Sertifikat holati:": { ru: "Статус сертификата:", en: "Certificate status:" },
  "Sertifikatim yo'q (Test savollari bo'yicha)": { ru: "Сертификата нет (по тестам)", en: "No certificate (by test answers)" },
  "Milliy sertifikat (A+, A) — 100% Maksimal ball (93 ball)": { ru: "Нац. сертификат (A+, A) — 100% Максимум (93 балла)", en: "National Cert (A+, A) — 100% Max (93 pts)" },
  "Milliy sertifikat (B+, B) — 85% Proporsional ball (79.1 ball)": { ru: "Нац. сертификат (B+, B) — 85% (79.1 балла)", en: "National Cert (B+, B) — 85% (79.1 pts)" },
  "Milliy sertifikat (C+, C) — 70% Proporsional ball (65.1 ball)": { ru: "Нац. сертификат (C+, C) — 70% (65.1 балла)", en: "National Cert (C+, C) — 70% (65.1 pts)" },
  "Milliy sertifikat (A+, A) — 100% Maksimal ball (63 ball)": { ru: "Нац. сертификат (A+, A) — 100% Максимум (63 балла)", en: "National Cert (A+, A) — 100% Max (63 pts)" },
  "Milliy sertifikat (B+, B) — 85% Proporsional ball (53.6 ball)": { ru: "Нац. сертификат (B+, B) — 85% (53.6 балла)", en: "National Cert (B+, B) — 85% (53.6 pts)" },
  "Milliy sertifikat (C+, C) — 70% Proporsional ball (44.1 ball)": { ru: "Нац. сертификат (C+, C) — 70% (44.1 балла)", en: "National Cert (C+, C) — 70% (44.1 pts)" },
  "To'g'ri javoblar soni (0-30):": { ru: "Количество верных ответов (0-30):", en: "Correct answers (0-30):" },
  "Majburiy 3 ta fan (har biri 1.1 ball)": { ru: "3 обязательных предмета (по 1.1 балла)", en: "3 Compulsory Subjects (1.1 pts each)" },
  "Ona tili (10 ta)": { ru: "Родной язык (10)", en: "Native Language (10)" },
  "Matematika (10 ta)": { ru: "Математика (10)", en: "Mathematics (10)" },
  "Tarix (10 ta)": { ru: "История (10)", en: "History (10)" },
  "Sertifikat": { ru: "Сертификат", en: "Certificate" },
  "Hisoblangan Jami DTM bali:": { ru: "Итоговый расчётный балл ББА:", en: "Computed Total DTM Score:" },
  "Profilga saqlash": { ru: "Сохранить в профиль", en: "Save to Profile" },
  "Harbiy qism qo'mondonligi tavsiyanomasi": { ru: "Рекомендация воинской части", en: "Military Command Recommendation" },
  "To'plangan ballga nisbatan +50% qo'shimcha ball imtiyozi": { ru: "+50% дополнительных баллов к результату", en: "+50% bonus score multiplier" },
  "Hisoblangan samarali ball:": { ru: "Эффективный расчётный балл:", en: "Effective Score:" },
  "Holat:": { ru: "Статус:", en: "Status:" },
  "Raqobatbardosh": { ru: "Конкурентоспособный", en: "Competitive" },
  "Universitetlar bo'yicha ehtimolliklar": { ru: "Шансы по университетам", en: "University Admission Probabilities" },
  "Tanlangan yo'nalishdagi barcha OTMlarning kirish ballari va ehtimolligi": { ru: "Проходные баллы и вероятности по всем вузам направления", en: "Cutoff scores and odds across matching universities" },
  "2026-yil natijalari": { ru: "Итоги 2026 года", en: "2026 Results" },
  "Barcha viloyatlar": { ru: "Все регионы", en: "All regions" },
  "Grant yuqori": { ru: "Высокий грант", en: "High Grant Odds" },
  "Kontrakt kafolatlangan": { ru: "Контракт гарантирован", en: "Guaranteed Contract" },
  "Masofaviy (Online)": { ru: "Дистанционно (Online)", en: "Distance (Online)" },
  "Mening 5 ta OTMim": { ru: "Мои 5 вузов", en: "My Top 5" },
  "To'liq OTMlar katalogiga o'tish": { ru: "Перейти в каталог вузов", en: "Go to Full University Catalog" },
  "⚡ Compass PRO • Chuqurlashtirilgan AI Strategiya": { ru: "⚡ Compass PRO • Углублённая AI Стратегия", en: "⚡ Compass PRO • Deep AI Strategy" },
  "5 ta OTMni xatosiz tanlash uchun PRO Hisobot oling": { ru: "Получите PRO-отчёт для безошибочного выбора 5 вузов", en: "Get a PRO Report to choose your 5 universities without error" },
  "PRO Tahlilni ko'rish (29,000 so'm)": { ru: "Открыть PRO-анализ (29,000 сум)", en: "View PRO Report (29,000 UZS)" },
  "— 2027/2028 Qabul Tahliliy Platformasi": { ru: "— Аналитическая платформа приёма 2027/2028", en: "— 2027/2028 Admissions Analytics Platform" },
  "© 2026 Barcha huquqlar himoyalangan.": { ru: "© 2026 Все права защищены.", en: "© 2026 All rights reserved." },

  // Universities Catalog Page
  "O'zbekistondagi Barcha OTMlar va Yo'nalishlar Bazasi": { ru: "База Всех Вузов и Направлений Узбекистана", en: "Directory of All Universities & Majors in Uzbekistan" },
  "Davlat, xalqaro filial va akkreditatsiyadan o'tgan nodavlat oliy ta'lim muassasalarining batafsil yo'nalishlari, o'tgan yilgi grant va kontrakt o'tish ballari, qabul kvotalari va o'rtacha to'lov-shartnoma narxlari.": {
    ru: "Подробные направления государственных, международных и аккредитованных частных вузов, проходные баллы на грант и контракт, квоты и стоимость обучения.",
    en: "Detailed majors, grant and contract cutoffs, admission quotas, and average tuition fees across public, international, and private universities."
  },
  "Jami OTMlar:": { ru: "Всего вузов:", en: "Total Universities:" },
  "Yo'nalishlar:": { ru: "Направлений:", en: "Majors:" },
  "⭐ Hamkor TOP-OTMlar": { ru: "⭐ Партнёрские ТОП-Вузы", en: "⭐ Partner TOP Universities" },
  "Xususiy va Xalqaro OTMlarga Kafolatlangan Qabul": { ru: "Гарантированное поступление в частные и международные вузы", en: "Guaranteed Admission to Private & International Universities" },
  "OTM joylashtirish →": { ru: "Разместить вуз →", en: "Feature University →" },
  "Ommabop sohalar:": { ru: "Популярные сферы:", en: "Popular fields:" },
  "💻 IT & Dasturlash": { ru: "💻 IT и Программирование", en: "💻 IT & Software" },
  "🩺 Tibbiyot & Farmatsiya": { ru: "🩺 Медицина и Фармация", en: "🩺 Medicine & Pharmacy" },
  "📊 Iqtisodiyot & Bank": { ru: "📊 Экономика и Банки", en: "📊 Economics & Banking" },
  "⚖️ Yurisprudensiya & Huquq": { ru: "⚖️ Юриспруденция и Право", en: "⚖️ Law & Jurisprudence" },
  "🌐 Xorijiy tillar & Lingvistika": { ru: "🌐 Ин. языки и Лингвистика", en: "🌐 Languages & Linguistics" },
  "🎓 Pedagogika & Ta'lim": { ru: "🎓 Педагогика и Образование", en: "🎓 Pedagogy & Education" },
  "Qidiruv va Kengaytirilgan Filtrlar": { ru: "Поиск и Расширенные Фильтры", en: "Search & Advanced Filters" },
  "Natijalar:": { ru: "Результаты:", en: "Results:" },
  "Barcha viloyatlar (O'zbekiston)": { ru: "Все регионы (Узбекистан)", en: "All Regions (Uzbekistan)" },
  "Barcha turlari": { ru: "Все типы", en: "All Types" },
  "Davlat OTM": { ru: "Государственный вуз", en: "Public University" },
  "Xalqaro filial": { ru: "Международный филиал", en: "International Branch" },
  "Nodavlat / Xususiy": { ru: "Частный вуз", en: "Private University" },
  "Barcha shakllar": { ru: "Все формы", en: "All Modes" },
  "Kunduzgi ta'lim": { ru: "Дневное обучение", en: "Full-time" },
  "🌐 Masofaviy (Online)": { ru: "🌐 Дистанционное (Online)", en: "🌐 Distance (Online)" },
  "Sirtqi ta'lim": { ru: "Заочное обучение", en: "Part-time" },
  "Kechki ta'lim": { ru: "Вечернее обучение", en: "Evening" },
  "Grant bali: Yuqori": { ru: "Балл гранта: выше", en: "Grant score: High" },
  "Grant bali: Past": { ru: "Балл гранта: ниже", en: "Grant score: Low" },
  "Kontrakt: Arzon": { ru: "Контракт: дешевле", en: "Contract: Affordable" },
  "Tozalash": { ru: "Сбросить", en: "Reset" },
  "Mos keluvchi OTM topilmadi": { ru: "Подходящие вузы не найдены", en: "No matching universities found" },
  "Filtrlarni tozalash": { ru: "Сбросить фильтры", en: "Reset Filters" },
  "Barchasini tozalash": { ru: "Очистить всё", en: "Clear All" },
  "Ushbu OTMlar bo'yicha ballni tekshirish": { ru: "Проверить баллы для этих вузов", en: "Check scores for these universities" },
  "Bo'limlar": { ru: "Разделы", en: "Sections" },
  "Bosh sahifa": { ru: "Главная", en: "Home" },
  "Smart Ball Prognozi": { ru: "Умный Прогноз Баллов", en: "Smart Score Predictor" },
  "Imtiyozlar va Sertifikatlar": { ru: "Льготы и Сертификаты", en: "Privileges & Certificates" },
  "Qabul Yo'l Xaritasi 2027": { ru: "Дорожная карта 2027", en: "Admissions Roadmap 2027" },
  "Foydali Manbalar": { ru: "Полезные ресурсы", en: "Useful Resources" },
  "Ma'lumotlar Yangilanishi": { ru: "Обновление данных", en: "Data Updates" },
  "Baza holati: 2026 Faol": { ru: "Статус базы: 2026 Активна", en: "Database Status: 2026 Active" },

  // Tests Page
  "Yil Bo'yi Tayyorgarlik • 2027/2028 Qabuliga Mashq": { ru: "Круглогодичная Подготовка • Практика к Приёму 2027/2028", en: "Year-Round Prep • Practice for 2027/2028 Admissions" },
  "Onlayn Blok Testlar va Kunlik Mashqlar": { ru: "Онлайн Блок-тесты и Ежедневная Практика", en: "Online Block Tests & Daily Practice" },
  "Faqat yozda emas, yilning istalgan kunida bilimingizni sinang! Har kunlik 5 ta tezkor savolni yeching yoki to'liq DTM blok testini topshirib, natijangizni darhol Ball Prognoziga yuboring.": {
    ru: "Проверяйте знания в любой день года, не только летом! Решайте ежедневные 5 быстрых вопросов или полный блок-тест ГЦТ и отправляйте баллы в Прогноз.",
    en: "Test your knowledge any day of the year! Solve the daily 5-question sprint or take a full UZBMB block exam and send your score straight to the Predictor."
  },
  "Kunlik seriya:": { ru: "Дневная серия:", en: "Daily streak:" },
  "Yechilgan savollar:": { ru: "Решено вопросов:", en: "Questions solved:" },
  "Kunlik Sprint • 5 ta Savol": { ru: "Дневной Спринт • 5 вопросов", en: "Daily Sprint • 5 Questions" },
  "Bugungi Tezkor Bilim Tekshiruvi": { ru: "Быстрая проверка знаний на сегодня", en: "Today's Quick Knowledge Check" },
  "Javoblarni tekshirish": { ru: "Проверить ответы", en: "Check Answers" },
  "UZBMB / DTM Standart Simulyatori": { ru: "Стандартный Симулятор УЗБМБ / ГЦТ", en: "Official UZBMB / DTM Simulator" },
  "Blok Test va Fanlar Majmuasi Imtihoni": { ru: "Блок-тест и Экзамен по Комплексу Предметов", en: "Block Test & Subject Cluster Exam" },
  "1. Imtihon Rejimini Tanlang:": { ru: "1. Выберите режим экзамена:", en: "1. Select Exam Mode:" },
  "2. Yo'nalish va Fanlar Majmuasi:": { ru: "2. Направление и блок предметов:", en: "2. Subject Cluster:" },
  "2. Mashq Fani (30 ta savol):": { ru: "2. Предмет тренировки (30 вопросов):", en: "2. Practice Subject (30 questions):" },
  "To'liq DTM Imtihoni": { ru: "Полный Экзамен ГЦТ", en: "Full DTM Exam" },
  "Haqiqiy": { ru: "Реальный", en: "Official" },
  "90 ta savol (30 + 30 + 30) • 180 daqiqa • 189.0 ballik shkala": { ru: "90 вопросов (30 + 30 + 30) • 180 минут • шкала 189.0", en: "90 questions (30 + 30 + 30) • 180 min • 189.0 scale" },
  "Tezkor Blok Test": { ru: "Быстрый Блок-тест", en: "Fast Block Test" },
  "2x Tez": { ru: "2x Быстрее", en: "2x Faster" },
  "45 ta savol (15 + 15 + 15) • 60 daqiqa • 189.0 ga proporsional": { ru: "45 вопросов (15 + 15 + 15) • 60 минут • пересчёт в 189.0", en: "45 questions (15 + 15 + 15) • 60 min • scaled to 189.0" },
  "Yakka Fan Mashqi": { ru: "Тренировка 1 Предмета", en: "Single Subject Practice" },
  "1 Fan": { ru: "1 Предмет", en: "1 Subject" },
  "30 ta savol • 45 daqiqa • Tanlangan mutaxassislik fani": { ru: "30 вопросов • 45 минут • выбранный профильный предмет", en: "30 questions • 45 min • selected major subject" },
  "To'liq DTMni Boshlash (180 daq)": { ru: "Начать полный тест (180 мин)", en: "Start Full DTM (180 min)" },
  "Tezkor Blokni Boshlash (60 daq)": { ru: "Начать быстрый блок (60 мин)", en: "Start Fast Block (60 min)" },
  "Fan Mashqini Boshlash (45 daq)": { ru: "Начать тренировку (45 мин)", en: "Start Subject Practice (45 min)" },
  "Oxirgi Topshirilgan Imtihonlar": { ru: "Последние сданные экзамены", en: "Recent Exam History" },
  "Tarixni tozalash": { ru: "Очистить историю", en: "Clear History" },
  "Testni yakunlash": { ru: "Завершить тест", en: "Finish Test" },
  "Javoblar varaqasi (OMR)": { ru: "Бланк ответов (OMR)", en: "OMR Answer Sheet" },
  "Titul Varaqasi Navigatsiyasi (Savolga o'tish uchun bosing)": { ru: "Навигация по титульному листу (нажмите для перехода)", en: "OMR Question Navigator (click to jump)" },
  "Belgilangan": { ru: "Отмечено", en: "Answered" },
  "Shubhali": { ru: "Под вопросом", en: "Flagged" },
  "Bo'sh": { ru: "Пусто", en: "Unanswered" },
  "Yakuniy DTM Natijangiz:": { ru: "Ваш итоговый результат ГЦТ:", en: "Your Final DTM Score:" },
  "Yakka Fan Natijasi:": { ru: "Результат по предмету:", en: "Single Subject Score:" },
  "Natijani Ball Prognoziga yuborish": { ru: "Отправить балл в Прогноз", en: "Send Score to Predictor" },
  "Yangi test": { ru: "Новый тест", en: "New Test" },
  "Tahlil ko'rinishi:": { ru: "Фильтр разбора:", en: "Review Filter:" },
  "Barcha savollar": { ru: "Все вопросы", en: "All Questions" },
  "Faqat xato va belgilanmaganlar": { ru: "Только ошибки и пропуски", en: "Wrong & Unanswered Only" },

  // Privileges Page
  "Imtiyozlar & Maxsus Kvotalar": { ru: "Льготы и Специальные Квоты", en: "Privileges & Special Quotas" },
  "Abituriyent Rasmiy Huquqiy Qo'llanmasi": { ru: "Официальный Правовой Справочник Абитуриента", en: "Official Applicant Legal Handbook" },
  "O'zbekistondagi Barcha Rasmiy Imtiyozlar va Maxsus Kvotalar": { ru: "Все Официальные Льготы и Спецквоты Узбекистана", en: "All Official Admission Privileges & Quotas in Uzbekistan" },
  "Sertifikat ballini hisoblash": { ru: "Рассчитать балл сертификата", en: "Calculate Certificate Score" },
  "Tezkor Maslahat": { ru: "Быстрый Совет", en: "Quick Tip" },
  "Sizda qanday sertifikat yoki tavsiyanoma bor?": { ru: "Какой сертификат или льгота у вас есть?", en: "What certificate or privilege do you hold?" },
  "Chet Tili va Umumta'lim Fanlari Sertifikatlari": { ru: "Сертификаты Иностранных Языков и Общеобразовательных Предметов", en: "Foreign Language & National Subject Certificates" },
  "DTM testida maksimal ball beruvchi milliy va xalqaro hujjatlar": { ru: "Документы, дающие максимальные баллы на тестировании ГЦТ", en: "National & international certificates granting maximum exam points" },
  "Sertifikat turi": { ru: "Тип сертификата", en: "Certificate Type" },
  "Talab etiladigan daraja": { ru: "Требуемый уровень", en: "Required Level" },
  "Beriladigan imtiyoz": { ru: "Льгота", en: "Score Benefit" },
  "100% Maksimal ball": { ru: "100% Максимальный балл", en: "100% Maximum Score" },
  "Sertifikat darajasi": { ru: "Уровень сертификата", en: "Certificate Grade" },
  "Hisoblanish foizi": { ru: "Процент начисления", en: "Percentage Awarded" },
  "Maxsus Ijtimoiy Kvotalar va Tavsiyanomalar": { ru: "Специальные Социальные Квоты и Рекомендации", en: "Special Social Quotas & Recommendations" },
  "Xotin-qizlar uchun 4% li grant": { ru: "4% Государственный грант для девушек", en: "4% State Grant Quota for Women" },
  "Harbiy xizmat tavsiyanomasi": { ru: "Рекомендация воинской службы", en: "Military Service Recommendation" },
  "Olimpiada va davlat mukofotlari": { ru: "Победители Олимпиад и Госнаград", en: "Olympiad Winners & State Awards" },
  "Nogironligi bo'lgan shaxslar kvotasi": { ru: "Квота для лиц с инвалидностью", en: "Disability Quota" },
  "Mehribonlik uylari tarbiyalanuvchilari": { ru: "Воспитанники домов Мехрибонлик", en: "Orphanage Graduate Quota" },
  "Maqsadli Qabul": { ru: "Целевой Приём", en: "Targeted Regional Admission" },
  "Imtiyozlar bo'yicha Ko'p Beriladigan Savollar": { ru: "Частые вопросы о льготах (FAQ)", en: "Frequently Asked Questions on Privileges" },

  // Roadmap Page
  "Abituriyent Yo'l Xaritasi 2027/2028": { ru: "Дорожная карта Абитуриента 2027/2028", en: "Applicant Roadmap 2027/2028" },
  "Yakuniy maqsad:": { ru: "Итоговая цель:", en: "Final Goal:" },
  "Talabalik guvohnomasi": { ru: "Студенческий билет", en: "Student ID Card" },
  "Onlayn Ro'yxatdan O'tish (my.uzbmb.uz)": { ru: "Онлайн Регистрация (my.uzbmb.uz)", en: "Online Registration (my.uzbmb.uz)" },
  "Kerakli Hujjatlar": { ru: "Необходимые документы", en: "Required Documents" },
  "Tanlanadigan Parametrlar": { ru: "Выбираемые параметры", en: "Selected Parameters" },
  "To'lov Shartlari": { ru: "Условия оплаты", en: "Payment Terms" },
  "Mutlaqo bepul": { ru: "Абсолютно бесплатно", en: "Completely free" },
  "Bepul": { ru: "Бесплатно", en: "Free" },
  "Ruxsatnoma va DTM Test Sinovlari": { ru: "Пропуск и Тестовые Испытания ГЦТ", en: "Exam Permit & DTM Test Sessions" },
  "Test Sinovlari Tuzilishi va Maksimal 189.0 Ballik Shkala:": { ru: "Структура тестов и 189-балльная шкала:", en: "Exam Structure & 189.0-Point Scale:" },
  "5 tagacha OTM va Ta'lim Shaklini Tanlash": { ru: "Выбор до 5 вузов и формы обучения", en: "Choosing up to 5 Universities & Study Modes" },
  "YAKUNIY MANDAT VA TALABALIK": { ru: "ИТОГОВЫЙ МАНДАТ И ЗАЧИСЛЕНИЕ", en: "FINAL MANDATE & ADMISSION" },
  "Imtihon Kunidagi Qoidalar va Yo'riqnoma": { ru: "Правила поведения в день экзамена", en: "Exam Day Rules & Guidelines" },
  "Shart bo'lgan narsalar (Ruxsat etilgan):": { ru: "Обязательные и разрешённые вещи:", en: "Required & Allowed Items:" },
  "Qat'iyan taqiqlangan buyumlar (Chetlashtirish asosi):": { ru: "Строго запрещённые предметы:", en: "Strictly Prohibited Items:" },

  // Centers Page
  "Tasdiqlangan Tayyorlov Markazlari Katalogi": { ru: "Каталог Проверенных Учебных Центров", en: "Verified Prep Centers Directory" },
  "Abituriyent O'quv Markazlari va Hamkorlik": { ru: "Учебные Центры и Партнёрство", en: "Applicant Prep Centers & Partnerships" },
  "Hududingiz va maqsadli fanlaringiz bo'yicha eng kuchli o'quv markazlarini toping va bepul sinov darsiga yoziling.": {
    ru: "Найдите лучшие учебные центры по вашему региону и предметам и запишитесь на бесплатный пробный урок.",
    en: "Find the top prep centers by region and subject and sign up for a free trial lesson."
  },
  "Topilgan:": { ru: "Найдено:", en: "Found:" },
  "Barcha hududlar": { ru: "Все регионы", en: "All Regions" },
  "Barcha fanlar": { ru: "Все предметы", en: "All Subjects" },
  "Biznes va Monetizatsiya Platformasi": { ru: "Платформа для Бизнеса и Партнёрства", en: "Business & Partnership Platform" },
  "Xususiy OTMlar va O'quv Markazlari uchun Hamkorlik": { ru: "Сотрудничество для частных вузов и учебных центров", en: "Partnerships for Private Universities & Prep Centers" },
  "Xususiy OTM TOP": { ru: "Частный Вуз ТОП", en: "Private Univ TOP" },
  "O'quv Markazi PRO": { ru: "Учебный Центр PRO", en: "Prep Center PRO" },
  "Compass PRO Tahlil": { ru: "Compass PRO Аналитика", en: "Compass PRO Analytics" },
  "Xususiy OTM TOP paketi": { ru: "Пакет Частный Вуз ТОП", en: "Private Univ TOP Package" },
  "O'quv markazi PRO paketi": { ru: "Пакет Учебный Центр PRO", en: "Prep Center PRO Package" },
  "Maxsus reklama hamkorligi": { ru: "Специальное рекламное партнёрство", en: "Custom Ad Partnership" },
  "Hamkorlik so'rovi yuborish": { ru: "Отправить заявку", en: "Send Partnership Request" }
};

const PLACEHOLDER_DICT = {
  "footer_news_placeholder": {
    uz: "Sizning elektron pochtangiz...",
    ru: "Ваш адрес электронной почты...",
    en: "Your email address..."
  },
  "Sizning elektron pochtangiz...": {
    ru: "Ваш адрес электронной почты...",
    en: "Your email address..."
  },
  "Savolingiz yoki ballingizni yozing...": {
    ru: "Напишите вопрос или ваш балл...",
    en: "Type your question or score..."
  },
  "OTM nomi, yo'nalish yoki kod...": {
    ru: "Название вуза, направление или код...",
    en: "University name, major or code..."
  },
  "OTM nomi, qisqartmasi yoki kodi...": {
    ru: "Название, аббревиатура или код вуза...",
    en: "University name, short code..."
  },
  "Markaz nomi yoki fan (Matematika, IELTS)...": {
    ru: "Название центра или предмет (Математика, IELTS)...",
    en: "Center name or subject (Math, IELTS)..."
  },
  "OTM yoki O'quv markazi nomi": {
    ru: "Название вуза или учебного центра",
    en: "University or Prep Center name"
  },
  "Aloqa telefoni (+998 ...)": {
    ru: "Контактный телефон (+998 ...)",
    en: "Contact phone (+998 ...)"
  },
  "Login, @username yoki telefon raqam": {
    ru: "Логин, @username или номер телефона",
    en: "Username, @handle or phone number"
  },
  "Loginingizni kiriting": {
    ru: "Введите ваш логин",
    en: "Enter your username"
  },
  "Parolni kiriting...": {
    ru: "Введите пароль...",
    en: "Enter password..."
  },
  "Yangi parolni takrorlang": {
    ru: "Повторите новый пароль",
    en: "Repeat new password"
  },
  "Kamida 6 ta belgi": {
    ru: "Минимум 6 символов",
    en: "At least 6 characters"
  },
  "Kamida 4 ta belgi": {
    ru: "Минимум 4 символа",
    en: "At least 4 characters"
  }
};

const ORIG_NODE_TEXT = new WeakMap();
const ORIG_OPTION_TEXT = new WeakMap();
const ORIG_PLACEHOLDER = new WeakMap();
let currentLang = localStorage.getItem('sc_lang') || 'uz';
let isApplyingI18n = false;
let i18nObserverStarted = false;

function translateDynamicPattern(orig, lang) {
  if (lang === 'uz') return orig;
  const t = orig.replace(/\s+/g, ' ').trim();
  let m;

  if ((m = t.match(/^(\d+)\s+ta OTM$/))) {
    return lang === 'ru' ? `${m[1]} вузов` : `${m[1]} universities`;
  }
  if ((m = t.match(/^(\d+)\s+ta yo'nalish$/))) {
    return lang === 'ru' ? `${m[1]} направлений` : `${m[1]} majors`;
  }
  if ((m = t.match(/^(\d+)\s+ta markaz$/))) {
    return lang === 'ru' ? `${m[1]} центров` : `${m[1]} centers`;
  }
  if ((m = t.match(/^Ko'rsatilmoqda:\s*(\d+)\s+ta OTM$/))) {
    return lang === 'ru' ? `Показано: ${m[1]} вузов` : `Showing: ${m[1]} universities`;
  }
  if ((m = t.match(/^(\d+)\s+kun$/))) {
    return lang === 'ru' ? `${m[1]} дн.` : `${m[1]} days`;
  }
  if ((m = t.match(/^(\d+)\s+ta$/))) {
    return lang === 'ru' ? `${m[1]} шт.` : `${m[1]} items`;
  }
  if ((m = t.match(/^([\d.]+)\s+ball$/))) {
    return lang === 'ru' ? `${m[1]} баллов` : `${m[1]} pts`;
  }
  if ((m = t.match(/^To'g'ri javoblar:\s*(\d+)\s*\/\s*(\d+)\s*\((\d+%)\)(.*)$/))) {
    return lang === 'ru'
      ? `Верных ответов: ${m[1]} / ${m[2]} (${m[3]})${m[4].replace('Sarflangan vaqt:', 'Время:')}`
      : `Correct answers: ${m[1]} / ${m[2]} (${m[3]})${m[4].replace('Sarflangan vaqt:', 'Elapsed:')}`;
  }
  return null;
}

function translateSingleString(origText, lang) {
  const lead = (origText.match(/^\s*/) || [''])[0];
  const trail = (origText.match(/\s*$/) || [''])[0];
  const core = origText.replace(/\s+/g, ' ').trim();
  if (!core) return null;

  if (lang === 'uz') return null;

  const hit = PHRASE_DICT[core];
  if (hit && hit[lang]) {
    return lead + hit[lang] + trail;
  }

  const dyn = translateDynamicPattern(core, lang);
  if (dyn) {
    return lead + dyn + trail;
  }
  return null;
}

function isProtectedNode(el) {
  if (!el) return false;
  if (el.nodeType === 1) {
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE' || tag === 'OPTION') {
      return true;
    }
    if (el.hasAttribute && el.hasAttribute('data-i18n')) return true;
    if (el.id === 'blockTestQuestionsList' || el.id === 'dailyQuestionsContainer' || el.id === 'aiChatMessages' || el.id === 'omrNavigatorGrid') {
      return true;
    }
  }
  return false;
}

function applySmartDomTranslation(lang) {
  if (!document.body) return;

  // 1. Walk visible text nodes (skipping protected areas & data-i18n elements)
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      let cur = node.parentElement;
      while (cur) {
        if (isProtectedNode(cur)) return NodeFilter.FILTER_REJECT;
        cur = cur.parentElement;
      }
      return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);

  for (const node of nodes) {
    if (!ORIG_NODE_TEXT.has(node)) {
      ORIG_NODE_TEXT.set(node, node.nodeValue);
    }
    const orig = ORIG_NODE_TEXT.get(node);
    if (lang === 'uz') {
      if (node.nodeValue !== orig) node.nodeValue = orig;
    } else {
      const translated = translateSingleString(orig, lang);
      if (translated !== null && node.nodeValue !== translated) {
        node.nodeValue = translated;
      }
    }
  }

  // 2. Translate <option> items
  document.querySelectorAll('select option').forEach(opt => {
    if (opt.hasAttribute('data-i18n')) return;
    if (!ORIG_OPTION_TEXT.has(opt)) {
      ORIG_OPTION_TEXT.set(opt, opt.textContent);
    }
    const orig = ORIG_OPTION_TEXT.get(opt);
    if (lang === 'uz') {
      if (opt.textContent !== orig) opt.textContent = orig;
    } else {
      const translated = translateSingleString(orig, lang);
      if (translated !== null && opt.textContent !== translated) {
        opt.textContent = translated;
      }
    }
  });

  // 3. Translate placeholders (including any raw literal placeholders)
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
    if (inp.hasAttribute('data-i18n-placeholder')) return;
    if (!ORIG_PLACEHOLDER.has(inp)) {
      ORIG_PLACEHOLDER.set(inp, inp.getAttribute('placeholder') || '');
    }
    const orig = ORIG_PLACEHOLDER.get(inp);
    const hit = PLACEHOLDER_DICT[orig.trim()];
    if (hit && hit[lang]) {
      inp.placeholder = hit[lang];
    } else if (lang === 'uz') {
      inp.placeholder = orig;
    }
  });
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('sc_lang', lang);
  document.documentElement.lang = lang;

  isApplyingI18n = true;
  try {
    // 1. Explicit data-i18n bindings
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (TRANSLATIONS[lang][key]) {
        el.innerText = TRANSLATIONS[lang][key];
      }
    });

    // 2. Explicit data-i18n-placeholder bindings
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (TRANSLATIONS[lang][key]) {
        el.placeholder = TRANSLATIONS[lang][key];
      }
    });

    // 3. Smart full-page dictionary translation across all 7 pages
    applySmartDomTranslation(lang);

    // 4. Update language switcher UI buttons
    ['uz', 'ru', 'en'].forEach(l => {
      const btn = document.getElementById(`langBtn_${l}`);
      if (btn) {
        if (l === lang) {
          btn.className = "px-2 sm:px-2.5 py-0.5 sm:py-1 text-xs font-bold rounded-lg bg-brand-indigo text-white shadow-sm transition-all cursor-pointer";
        } else {
          btn.className = "px-2 sm:px-2.5 py-0.5 sm:py-1 text-xs font-medium rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer";
        }
      }
    });

    const langSelect = document.getElementById('langSelect');
    if (langSelect && langSelect.value !== lang) {
      langSelect.value = lang;
    }
  } finally {
    setTimeout(() => { isApplyingI18n = false; }, 0);
  }

  if (window.renderAuthUI) window.renderAuthUI();
  if (window.filterUniversities) window.filterUniversities();
  if (window.calculatePrognosis) window.calculatePrognosis();

  // Re-apply once dynamic JS callbacks finish rendering cards
  if (lang !== 'uz') {
    setTimeout(() => {
      isApplyingI18n = true;
      try { applySmartDomTranslation(currentLang); } finally { isApplyingI18n = false; }
    }, 30);
  }
}
window.setLanguage = setLanguage;
window.changeLanguage = setLanguage;

window.getTranslation = function(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
};

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);

  if (!i18nObserverStarted && typeof MutationObserver !== 'undefined' && document.body) {
    i18nObserverStarted = true;
    let rafTimer = null;
    const obs = new MutationObserver(() => {
      if (isApplyingI18n || currentLang === 'uz') return;
      if (rafTimer) clearTimeout(rafTimer);
      rafTimer = setTimeout(() => {
        isApplyingI18n = true;
        try { applySmartDomTranslation(currentLang); } finally { isApplyingI18n = false; }
      }, 40);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
});

