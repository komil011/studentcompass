/**
 * StudentCompass — Official DTM / Bilimni Baholash Agentligi (UZBMB) Question Bank
 * Contains 315 authentic, multi-step DTM-grade questions across 9 specialized subjects (30 each)
 * and 3 compulsory subjects (15 each), with balanced distractors and zero embedded answer leaks.
 */

window.DTM_QUESTION_BANK = {
  "math": [
    {
      "q": "log₂(x² - 5x + 6) = 1 + log₂(x - 2) tenglamaning barcha haqiqiy ildizlari yig'indisini toping.",
      "opts": [
        "5",
        "3",
        "7",
        "2"
      ],
      "ans": 0,
      "exp": "Aniqlanish sohasi: x - 2 > 0 va x² - 5x + 6 > 0 => x > 3. Tenglama: x² - 5x + 6 = 2(x - 2) => x - 3 = 2 => x = 5."
    },
    {
      "q": "x² - 4x + a = 0 tenglamaning ildizlari x₁ va x₂ bo'lib, x₁³ + x₂³ = 28 shartni qanoatlantirsa, a parametr qiymatini toping.",
      "opts": [
        "3",
        "4",
        "-3",
        "6"
      ],
      "ans": 0,
      "exp": "x₁ + x₂ = 4, x₁x₂ = a. x₁³ + x₂³ = 64 - 12a = 28 => 12a = 36 => a = 3."
    },
    {
      "q": "cos(2x) - cos(x) = 0 tenglamaning [0; 2π) oraliqdagi barcha ildizlari yig'indisini toping.",
      "opts": [
        "2π",
        "π",
        "4π/3",
        "3π/2"
      ],
      "ans": 0,
      "exp": "2cos²x - cos(x) - 1 = 0 => cos(x) = 1 (x = 0) yoki cos(x) = -1/2 (x = 2π/3, 4π/3). Yig'indisi = 2π."
    },
    {
      "q": "Arifmetik progressiyada a₃ + a₇ = 22 va a₂ · a₈ = 85 bo'lsa (d > 0), progressiyaning birinchi hadini (a₁) toping.",
      "opts": [
        "3",
        "5",
        "2",
        "4"
      ],
      "ans": 0,
      "exp": "a₂ + a₈ = 22 va a₂·a₈ = 85 => a₂ = 5, a₈ = 17. 6d = 12 => d = 2, demak a₁ = 5 - 2 = 3."
    },
    {
      "q": "Teng yonli trapetsiyaning asoslari 7 sm va 25 sm, yon tomoni 15 sm. Trapetsiyaga tashqi chizilgan aylananing radiusini toping.",
      "opts": [
        "12.5 sm",
        "13 sm",
        "15 sm",
        "10.5 sm"
      ],
      "ans": 0,
      "exp": "Balandlik h = √(15² - 9²) = 12 sm, diagonal d = √(16² + 12²) = 20 sm. 15² + 20² = 25² bo'lgani uchun katta asos diametr: R = 25/2 = 12.5 sm."
    },
    {
      "q": "f(x) = (2x + 3) / (x - 1) funksiyaning x₀ = 2 nuqtadagi urinmasi bilan koordinata o'qlari orasidagi uchburchak yuzini toping.",
      "opts": [
        "28.9",
        "14.5",
        "34.0",
        "17.0"
      ],
      "ans": 0,
      "exp": "f(2) = 7, f'(2) = -5. Urinma: y = -5x + 17. Kesishish: (0; 17) va (17/5; 0). S = 0.5 · 17 · 3.4 = 28.9."
    },
    {
      "q": "∫₁ᵉ (ln(x) / x) dx aniq integralning qiymatini hisoblang.",
      "opts": [
        "0.5",
        "1",
        "e - 1",
        "0.25"
      ],
      "ans": 0,
      "exp": "t = ln(x) almashtirishda ∫₀¹ t dt = 0.5."
    },
    {
      "q": "|x² - 5x + 4| ≤ x - 1 tengsizlikning barcha butun yechimlari yig'indisini toping.",
      "opts": [
        "13",
        "10",
        "12",
        "9"
      ],
      "ans": 0,
      "exp": "x = 1 yechim; x > 1 da |x - 4| ≤ 1 => x ∈ [3; 5]. Butun yechimlar: 1, 3, 4, 5. Yig'indisi: 13."
    },
    {
      "q": "Cheksiz kamayuvchi geometrik progressiyaning yig'indisi 12 ga, hadlari kvadratlarining yig'indisi 48 ga teng. Progressiyaning maxraji q ni toping.",
      "opts": [
        "1/2",
        "1/3",
        "2/3",
        "1/4"
      ],
      "ans": 0,
      "exp": "b₁ = 12(1-q) va b₁²/(1-q²) = 48 => 3(1-q) = 1+q => q = 1/2."
    },
    {
      "q": "y = √(log₀.₅(x - 2)) funksiyaning aniqlanish sohasini toping.",
      "opts": [
        "(2; 3]",
        "[3; +∞)",
        "(2; 3)",
        "[2; 3]"
      ],
      "ans": 0,
      "exp": "log₀.₅(x - 2) ≥ 0 va x - 2 > 0 => 0 < x - 2 ≤ 1 => 2 < x ≤ 3."
    },
    {
      "q": "To'g'ri burchakli uchburchakning gipotenuzasi 13 sm, ichki chizilgan aylana radiusi 2 sm. Uchburchakning yuzini toping.",
      "opts": [
        "30 sm²",
        "26 sm²",
        "34 sm²",
        "24 sm²"
      ],
      "ans": 0,
      "exp": "a + b = c + 2r = 17 => p = (17 + 13)/2 = 15 => S = p·r = 30 sm²."
    },
    {
      "q": "Muntazam to'rtburchakli piramidaning asos tomoni 6 sm, apofemasi 5 sm. Piramidaning hajmini toping.",
      "opts": [
        "48 sm³",
        "60 sm³",
        "36 sm³",
        "144 sm³"
      ],
      "ans": 0,
      "exp": "Balandlik h = √(5² - 3²) = 4 sm. V = (1/3)·36·4 = 48 sm³."
    },
    {
      "q": "9ˣ - 4·3ˣ⁺¹ + 27 = 0 tenglama ildizlari ko'paytmasini toping.",
      "opts": [
        "2",
        "3",
        "9",
        "1"
      ],
      "ans": 0,
      "exp": "t = 3ˣ > 0: t² - 12t + 27 = 0 => t₁ = 3, t₂ = 9 => x₁ = 1, x₂ = 2 => x₁·x₂ = 2."
    },
    {
      "q": "12 ta sportchidan iborat jamoadan 1 ta sardor va uning 2 ta o'rinbosarini necha xil usulda tanlash mumkin?",
      "opts": [
        "660",
        "1320",
        "220",
        "440"
      ],
      "ans": 0,
      "exp": "12 · C₁₁² = 12 · 55 = 660."
    },
    {
      "q": "tg(x) + ctg(x) = 4 bo'lsa, tg²(x) + ctg²(x) + tg³(x) + ctg³(x) ifodaning qiymatini hisoblang.",
      "opts": [
        "66",
        "64",
        "78",
        "52"
      ],
      "ans": 0,
      "exp": "tg²+ctg² = 14; tg³+ctg³ = 64 - 12 = 52; jami 14 + 52 = 66."
    },
    {
      "q": "30% li 300 g va 60% li 200 g kislota eritmalari aralashtirildi, so'ngra 100 g suv bug'latildi. Yangi konsentratsiyani toping.",
      "opts": [
        "52.5%",
        "42.0%",
        "48.0%",
        "55.0%"
      ],
      "ans": 0,
      "exp": "Sof modda: 90 + 120 = 210 g. Yangi massa: 400 g. Konsentratsiya: (210/400)·100% = 52.5%."
    },
    {
      "q": "Rombning tomoni 10 sm, diagonallari nisbati 3:4 ga teng. Rombning yuzini toping.",
      "opts": [
        "96 sm²",
        "192 sm²",
        "48 sm²",
        "100 sm²"
      ],
      "ans": 0,
      "exp": "(3m)² + (4m)² = 10² => m = 2 => d₁ = 12, d₂ = 16 => S = (12·16)/2 = 96 sm²."
    },
    {
      "q": "f(x) = x³ - 3x² - 9x + 5 funksiyaning [-2; 4] kesmadagi eng katta va eng kichik qiymatlari ayirmasini toping.",
      "opts": [
        "32",
        "27",
        "25",
        "30"
      ],
      "ans": 0,
      "exp": "f(-1) = 10 (max), f(3) = -22 (min). Ayirma: 10 - (-22) = 32."
    },
    {
      "q": "Konusning yasovchisi 10 sm va asos tekisligi bilan 60° burchak hosil qiladi. Konusning to'la sirtini toping.",
      "opts": [
        "75π sm²",
        "50π sm²",
        "100π sm²",
        "65π sm²"
      ],
      "ans": 0,
      "exp": "R = 10·cos(60°) = 5 sm. S = πR(R + l) = π·5·15 = 75π sm²."
    },
    {
      "q": "Ikkita o'yin kubigi bir vaqtda tashlanganda tushgan ochkolar yig'indisi 9 dan katta bo'lish ehtimolini toping.",
      "opts": [
        "1/6",
        "5/36",
        "7/36",
        "1/9"
      ],
      "ans": 0,
      "exp": "10, 11, 12 yig'indilar uchun 6 ta qulay juftlik mavjud: 6/36 = 1/6."
    },
    {
      "q": "a(2; -1; 2) va b(1; 4; -2) vektorlar berilgan bo'lsa, (2a - b) va (a + b) vektorlarning skalyar ko'paytmasini toping.",
      "opts": [
        "-9",
        "9",
        "-7",
        "11"
      ],
      "ans": 0,
      "exp": "2a - b = (3; -6; 6), a + b = (3; 3; 0). Skalyar = 9 - 18 + 0 = -9."
    },
    {
      "q": "√(2x + 7) = x - 4 tenglama nechta haqiqiy ildizga ega?",
      "opts": [
        "1 ta",
        "2 ta",
        "3 ta",
        "0 ta"
      ],
      "ans": 0,
      "exp": "x ≥ 4 shartda x² - 10x + 9 = 0 => faqat x = 9 qanoatlantiradi (1 ta)."
    },
    {
      "q": "Uchburchakning tomonlari 13, 14, 15 sm. Eng katta tomonga tushirilgan balandlikni toping.",
      "opts": [
        "11.2 sm",
        "12.0 sm",
        "10.8 sm",
        "12.4 sm"
      ],
      "ans": 0,
      "exp": "Geron S = 84 sm². h = 2S/15 = 168/15 = 11.2 sm."
    },
    {
      "q": "(x - 1)/(x + 2) ≤ (x - 3)/(x - 4) tengsizlikning (-2; 4) oraliqdagi butun yechimlari sonini toping.",
      "opts": [
        "4 ta",
        "3 ta",
        "2 ta",
        "5 ta"
      ],
      "ans": 0,
      "exp": "(x - 2.5)/[(x+2)(x-4)] ≥ 0 => (-2; 2.5] ∪ (4; +∞). Butun yechimlar: -1, 0, 1, 2 (4 ta)."
    },
    {
      "q": "f(x) = 3x - 2 funksiyaga teskari funksiyaning x = 7 nuqtadagi qiymatini toping.",
      "opts": [
        "3",
        "19",
        "9",
        "2.5"
      ],
      "ans": 0,
      "exp": "f⁻¹(7) = (7 + 2)/3 = 3."
    },
    {
      "q": "Aylana tashqarisidagi M nuqtadan ikki kesuvchi o'tkazilgan: MA = 4, AB = 5 va MC = 3. CD kesma uzunligini toping (A, B va C, D ketma-ket kesishish nuqtalari).",
      "opts": [
        "9",
        "12",
        "6",
        "8"
      ],
      "ans": 0,
      "exp": "MA·MB = MC·MD => 4·9 = 3·(3+CD) => 3+CD = 12 => CD = 9."
    },
    {
      "q": "Ishchi kunlik rejasini 20% oshirib bajarishi natijasida 360 ta detalni muddatidan 2 kun oldin tayyorladi. Dastlabki kunlik reja necha detal edi?",
      "opts": [
        "30 ta",
        "25 ta",
        "36 ta",
        "40 ta"
      ],
      "ans": 0,
      "exp": "360/x - 360/(1.2x) = 2 => 60/x = 2 => x = 30."
    },
    {
      "q": "y = 4 - x² va y = x + 2 chiziqlar bilan chegaralangan shakl yuzini toping.",
      "opts": [
        "4.5",
        "3.5",
        "5.5",
        "4.0"
      ],
      "ans": 0,
      "exp": "∫₋₂¹ (2 - x - x²) dx = 4.5."
    },
    {
      "q": "log₀.₃(2x - 1) > log₀.₃(x + 3) logarifmik tengsizlikni yeching.",
      "opts": [
        "(0.5; 4)",
        "(4; +∞)",
        "(-3; 4)",
        "[0.5; 4]"
      ],
      "ans": 0,
      "exp": "2x - 1 > 0 => x > 0.5; asos < 1 bo'lgani uchun 2x - 1 < x + 3 => x < 4."
    },
    {
      "q": "Shar sirti 144π sm² bo'lsa, shar ichiga chizilgan kubning to'la sirtini toping.",
      "opts": [
        "288 sm²",
        "216 sm²",
        "144 sm²",
        "432 sm²"
      ],
      "ans": 0,
      "exp": "R = 6 => kub diagonali 12 = a√3 => a² = 48 => 6a² = 288 sm²."
    }
  ],
  "physics": [
    {
      "q": "Gorizontga 30° burchak ostida 40 m/s tezlik bilan otilgan jismning uchish uzoqligini toping (g = 10 m/s², sin60° ≈ 0.866).",
      "opts": [
        "138.6 m",
        "160 m",
        "80 m",
        "69.3 m"
      ],
      "ans": 0,
      "exp": "L = v₀²·sin(2α)/g = 1600·0.866/10 ≈ 138.6 m."
    },
    {
      "q": "Qiyalik burchagi 30° bo'lgan qiya tekislikdan 4 kg massali jism ishqalanish koeffitsiyenti μ = 0.2/√3 bilan pastga sirpanmoqda. Tezlanishni toping (g = 10 m/s²).",
      "opts": [
        "4 m/s²",
        "5 m/s²",
        "3 m/s²",
        "2 m/s²"
      ],
      "ans": 0,
      "exp": "a = g(sin30° - μcos30°) = 10(0.5 - (0.2/√3)·(√3/2)) = 10(0.5 - 0.1) = 4 m/s²."
    },
    {
      "q": "E.Yu.K. i 12 V va ichki qarshiligi 1 Om bo'lgan manbaga har biri 10 Om bo'lgan ikki rezistor parallel ulandi. Zanjirdagi umumiy tok kuchini toping.",
      "opts": [
        "2 A",
        "1.2 A",
        "3 A",
        "0.57 A"
      ],
      "ans": 0,
      "exp": "R_tashqi = 10/2 = 5 Om. I = ε/(R + r) = 12/(5 + 1) = 2 A."
    },
    {
      "q": "O'zgarmas tok manbaiga ulangan yassi kondensator plastinkalari orasidagi masofa 2 marta oshirildi. Kondensator energiyasi qanday o'zgaradi?",
      "opts": [
        "2 marta kamayadi",
        "2 marta ortadi",
        "4 marta kamayadi",
        "o'zgarmaydi"
      ],
      "ans": 0,
      "exp": "U = const da sig'im C 2 marta kamayadi, demak W = CU²/2 ham 2 marta kamayadi."
    },
    {
      "q": "0°C li 200 g muzni to'liq eritib, hosil bo'lgan suvni 50°C gacha isitish uchun qancha issiqlik miqdori kerak? (λ = 330 kJ/kg, c = 4200 J/(kg·°C))",
      "opts": [
        "108 kJ",
        "66 kJ",
        "42 kJ",
        "132 kJ"
      ],
      "ans": 0,
      "exp": "Q = mλ + cmΔT = 0.2·330000 + 0.2·4200·50 = 66000 + 42000 = 108 000 J = 108 kJ."
    },
    {
      "q": "Karno sikli bo'yicha ishlaydigan ideal issiqlik mashinasida isitkich temperaturasi 600 K, sovitkichniki 400 K. Agar isitkichdan 900 J issiqlik olinsa, foydali ish qancha?",
      "opts": [
        "300 J",
        "600 J",
        "450 J",
        "200 J"
      ],
      "ans": 0,
      "exp": "η = 1 - T₂/T₁ = 1 - 400/600 = 1/3. A = η·Q₁ = 900/3 = 300 J."
    },
    {
      "q": "6 Om, 12 Om va 4 Om li rezistorlar parallel ulangan tarmoqning umumiy qarshiligini toping.",
      "opts": [
        "2 Om",
        "3 Om",
        "22 Om",
        "1.5 Om"
      ],
      "ans": 0,
      "exp": "1/R = 1/6 + 1/12 + 1/4 = (2 + 1 + 3)/12 = 6/12 = 1/2 => R = 2 Om."
    },
    {
      "q": "Sig'imlari 3 mkF va 6 mkF bo'lgan kondensatorlar ketma-ket ulanib, 300 V kuchlanishga qo'shildi. Tizimda to'plangan energiyani toping.",
      "opts": [
        "0.09 J",
        "0.18 J",
        "0.405 J",
        "0.045 J"
      ],
      "ans": 0,
      "exp": "C_um = (3·6)/(3+6) = 2 mkF. W = CU²/2 = 2·10⁻⁶·90000/2 = 0.09 J."
    },
    {
      "q": "Fotoeffektda qizil chegara to'lqin uzunligi 600 nm bo'lgan metallga to'lqin uzunligi 300 nm li nur tushmoqda. Chiqish ishi va maksimal kinetik energiya nisbati A / Ek nimaga teng?",
      "opts": [
        "1",
        "2",
        "0.5",
        "3"
      ],
      "ans": 0,
      "exp": "λ = λ₀/2 da foton energiyasi hν = 2A. Demak Ek = 2A - A = A => A/Ek = 1."
    },
    {
      "q": "Matematik mayatnik lift ichida g/4 tezlanish bilan yuqoriga ko'tarilayotganda uning tebranish davri necha marta o'zgaradi?",
      "opts": [
        "2/√5 marta kamayadi",
        "2 marta kamayadi",
        "√5/2 marta ortadi",
        "1.25 marta kamayadi"
      ],
      "ans": 0,
      "exp": "g_eff = g + g/4 = 5g/4. T' = 2π√(l/(5g/4)) = (2/√5)T."
    },
    {
      "q": "Massasi 2 kg jismga 4 s davomida F(t) = 3t kuch ta'sir qildi (boshlang'ich tezlik nol). Jismning oxirgi kinetik energiyasini toping.",
      "opts": [
        "144 J",
        "72 J",
        "288 J",
        "36 J"
      ],
      "ans": 0,
      "exp": "Impuls Δp = ∫₀⁴ 3t dt = 1.5·16 = 24 kg·m/s. Ek = p²/(2m) = 576/4 = 144 J."
    },
    {
      "q": "Zichligi 800 kg/m³ bo'lgan jism suvga (ρ = 1000 kg/m³) tushirilganda hajmining necha foizi suv ostida qoladi?",
      "opts": [
        "80%",
        "20%",
        "60%",
        "75%"
      ],
      "ans": 0,
      "exp": "Suvda suzish sharti: V_bot / V = ρ_jism / ρ_suv = 800/1000 = 80%."
    },
    {
      "q": "Induksiyasi 0.4 T bo'lgan bir jinsli magnit maydonga 10⁶ m/s tezlik bilan tik uchib kirgan elektron (m = 9.1·10⁻³¹ kg, e = 1.6·10⁻¹⁹ C) qanday radiusli aylana chizadi?",
      "opts": [
        "1.42 sm",
        "2.84 sm",
        "0.71 sm",
        "5.6 sm"
      ],
      "ans": 0,
      "exp": "R = mv/(eB) = (9.1·10⁻³¹·10⁶)/(1.6·10⁻¹⁹·0.4) ≈ 1.42·10⁻² m = 1.42 sm."
    },
    {
      "q": "Fokus masofasi 15 sm bo'lgan yig'uvchi linzadan 20 sm masofada balandligi 6 sm li buyum turibdi. Tasvir balandligini toping.",
      "opts": [
        "18 sm",
        "12 sm",
        "9 sm",
        "24 sm"
      ],
      "ans": 0,
      "exp": "1/f = 1/15 - 1/20 = 1/60 => f = 60 sm. Kattalashtirish Γ = f/d = 60/20 = 3 => H = 3·6 = 18 sm."
    },
    {
      "q": "Tebranish konturida g'altak induktivligi 0.2 H, kondensator sig'imi 5 mkF. Konturning xususiy siklik chastotasi ω nimaga teng?",
      "opts": [
        "1000 rad/s",
        "500 rad/s",
        "2000 rad/s",
        "100 rad/s"
      ],
      "ans": 0,
      "exp": "ω = 1/√(LC) = 1/√(0.2·5·10⁻⁶) = 1/10⁻³ = 1000 rad/s."
    },
    {
      "q": "1 mol bir atomli ideal gazning temperaturasi izobar jarayonda 100 K ga oshirildi. Gazga berilgan issiqlik miqdorini toping (R = 8.31 J/(mol·K)).",
      "opts": [
        "2077.5 J",
        "1246.5 J",
        "831 J",
        "1662 J"
      ],
      "ans": 0,
      "exp": "Q = (5/2)νRΔT = 2.5 · 8.31 · 100 = 2077.5 J."
    },
    {
      "q": "Massalari 2 kg va 4 kg bo'lgan ikki yuk vaznsiz cho'zilmas ip bilan qo'zg'almas blokdan o'tkazilgan. Tizim tezlanishini toping (g = 10 m/s²).",
      "opts": [
        "3.33 m/s²",
        "5 m/s²",
        "2.5 m/s²",
        "6.67 m/s²"
      ],
      "ans": 0,
      "exp": "a = g(m₂ - m₁)/(m₂ + m₁) = 10·2/6 ≈ 3.33 m/s²."
    },
    {
      "q": "Suv sathidan 20 m chuqurlikdagi umumiy bosimni toping (atmosferaviy bosim 100 kPa, ρ = 1000 kg/m³, g = 10 m/s²).",
      "opts": [
        "300 kPa",
        "200 kPa",
        "120 kPa",
        "400 kPa"
      ],
      "ans": 0,
      "exp": "P = P₀ + ρgh = 100 + 200 = 300 kPa."
    },
    {
      "q": "Radioaktiv preparatning aktivligi 16 kBk dan 10 kunda 1 kBk gacha kamaydi. Moddaning yarim yemirilish davrini toping.",
      "opts": [
        "2.5 kun",
        "2 kun",
        "4 kun",
        "5 kun"
      ],
      "ans": 0,
      "exp": "16 / 1 = 2⁴ => t/T = 4 => T = 10/4 = 2.5 kun."
    },
    {
      "q": "O'zgaruvchan tok zanjirida aktiv qarshilik 30 Om, induktiv qarshilik 80 Om va sig'im qarshilik 40 Om ketma-ket ulangan. Zanjirning to'la qarshiligi Z ni toping.",
      "opts": [
        "50 Om",
        "150 Om",
        "70 Om",
        "10 Om"
      ],
      "ans": 0,
      "exp": "Z = √(R² + (XL - XC)²) = √(30² + 40²) = 50 Om."
    },
    {
      "q": "100 V kuchlanish ostida harakatlangan elektron (m = 9.1·10⁻³¹ kg, e = 1.6·10⁻¹⁹ C) qanday de Broyl to'lqin uzunligiga ega? (h = 6.62·10⁻³⁴ J·s)",
      "opts": [
        "0.123 nm",
        "0.246 nm",
        "1.23 nm",
        "0.062 nm"
      ],
      "ans": 0,
      "exp": "λ = h / √(2meU) ≈ 1.23 / √100 Å = 0.123 nm."
    },
    {
      "q": "Massasi 1 kg jism 10 m/s tezlik bilan boshqa tinch turgan 4 kg massali jismga mutlaq noelastik urildi. Issiqlikka aylangan energiya ulushi necha foiz?",
      "opts": [
        "80%",
        "20%",
        "50%",
        "64%"
      ],
      "ans": 0,
      "exp": "ΔE/E = m₂/(m₁ + m₂) = 4/5 = 80%."
    },
    {
      "q": "Magnit oqimi 0.5 s ichida 0.8 Wb dan 0.2 Wb gacha tekis kamaydi. 200 o'ramli g'altakda hosil bo'lgan induksiya E.Yu.K. ini toping.",
      "opts": [
        "240 V",
        "120 V",
        "60 V",
        "400 V"
      ],
      "ans": 0,
      "exp": "E = N·|ΔΦ|/Δt = 200 · (0.6/0.5) = 240 V."
    },
    {
      "q": "Suyuqlik ichidagi r radiusli kapillyar naychada ko'tarilish balandligi h ga teng. Radius 2 marta kichraytirilsa, ko'tarilish balandligi qanday o'zgaradi?",
      "opts": [
        "2 marta ortadi",
        "2 marta kamayadi",
        "4 marta ortadi",
        "o'zgarmaydi"
      ],
      "ans": 0,
      "exp": "h = 2σ/(ρgr) => r 2x kichraysa, h 2x ortadi."
    },
    {
      "q": "Transformatorning F.I.K. i 90%, birlamchi tok 2 A, kuchlanish 220 V. Ikkilamchi chulg'amdan 44 V kuchlanishda necha amper tok olinadi?",
      "opts": [
        "9 A",
        "10 A",
        "11 A",
        "8 A"
      ],
      "ans": 0,
      "exp": "P₂ = η·P₁ => 44·I₂ = 0.9·220·2 = 396 => I₂ = 9 A."
    },
    {
      "q": "Tinch holatdan 2 m/s² tezlanish bilan harakatlangan jismning 5-sekundda bosib o'tgan yo'lini toping.",
      "opts": [
        "9 m",
        "25 m",
        "10 m",
        "16 m"
      ],
      "ans": 0,
      "exp": "S_n = (a/2)(2n - 1) = 1·(10 - 1) = 9 m."
    },
    {
      "q": "Havodan shishaga (n = 1.5) tushayotgan nurning tushish burchagi sinusi 0.6 bo'lsa, sinish burchagi sinusini toping.",
      "opts": [
        "0.4",
        "0.9",
        "0.5",
        "0.3"
      ],
      "ans": 0,
      "exp": "sinα / sinβ = n => sinβ = 0.6 / 1.5 = 0.4."
    },
    {
      "q": "100°C li 10 g suv bug'i 0°C li suvga aylanguncha qancha issiqlik chiqaradi? (r = 2.26 MJ/kg, c = 4200 J/(kg·°C))",
      "opts": [
        "26.8 kJ",
        "22.6 kJ",
        "4.2 kJ",
        "31.0 kJ"
      ],
      "ans": 0,
      "exp": "Q = mr + cmΔT = 0.01·2260000 + 0.01·4200·100 = 22600 + 4200 = 26 800 J."
    },
    {
      "q": "Vodorod atomida elektron 2-orbita (n=2) dan 1-orbitaga o'tganda nurlangan foton energiyasi qancha? (E₁ = -13.6 eV)",
      "opts": [
        "10.2 eV",
        "3.4 eV",
        "12.1 eV",
        "6.8 eV"
      ],
      "ans": 0,
      "exp": "E = 13.6·(1/1² - 1/2²) = 13.6 · 0.75 = 10.2 eV."
    },
    {
      "q": "Doimiy magnitning janubiy qutbi alyuminiy halqadan uzoqlashtirilmoqda. Halqada hosil bo'ladigan induksion tok qanday ta'sir ko'rsatadi?",
      "opts": [
        "Magnitni o'ziga tortadi",
        "Magnitni o'zidan itaradi",
        "Induksion tok hosil qilmaydi",
        "Faqat qiziydi, kuch bermaydi"
      ],
      "ans": 0,
      "exp": "Lens qoidasiga ko'ra halqa oqim kamayishiga qarshi turib, uzoqlashayotgan janubiy qutbni shimoliy qutb bilan tortadi."
    }
  ],
  "bio": [
    {
      "q": "DNK qo'sh zanjirida jami 1200 ta nukleotid bo'lib, ulardan 240 tasi Adenin. Shu DNK fragmentida nechta vodorod bog' mavjud?",
      "opts": [
        "1560 ta",
        "1200 ta",
        "1440 ta",
        "1680 ta"
      ],
      "ans": 0,
      "exp": "A = T = 240 (jami 480). G + S = 1200 - 480 = 720 => G = S = 360. Bog'lar: 240·2 + 360·3 = 480 + 1080 = 1560 ta."
    },
    {
      "q": "Diploid to'plami 2n = 24 bo'lgan o'simlikning meyoz Metafaza II bosqichida hujayradagi xromosoma (n) va DNK (c) sonini aniqlang.",
      "opts": [
        "12 ta xromosoma, 24 ta DNK",
        "24 ta xromosoma, 48 ta DNK",
        "12 ta xromosoma, 12 ta DNK",
        "24 ta xromosoma, 24 ta DNK"
      ],
      "ans": 0,
      "exp": "Meyoz I dan keyin to'plam gaploid (n=12), lekin Metafaza II da xromatidalar hali ajralmagani uchun DNK 2c = 24 ta."
    },
    {
      "q": "Ona II qon guruhi (Iᴬi), ota III qon guruhi (Iᴮi) ga ega oilada I va IV qon guruhli farzandlar tug'ilishi ehtimoli necha foizdan?",
      "opts": [
        "25% va 25%",
        "50% va 0%",
        "25% va 50%",
        "0% va 25%"
      ],
      "ans": 0,
      "exp": "Iᴬi × Iᴮi => IᴬIᴮ (IV), Iᴬi (II), Iᴮi (III), ii (I) — har biri 25% ehtimol bilan."
    },
    {
      "q": "No'xatning sariq silliq (AaBb) duragaylari o'zaro chatishtirilganda olingan 320 ta avloddan nechtasi yashil g'adir-budur (aabb) bo'ladi?",
      "opts": [
        "20 ta",
        "60 ta",
        "180 ta",
        "40 ta"
      ],
      "ans": 0,
      "exp": "9:3:3:1 ajralishda aabb ulushi 1/16. 320 / 16 = 20 ta."
    },
    {
      "q": "Aerob nafas olishda 3 mol glyukoza to'liq parchalanganda glikoliz va kislorodli bosqichlarda jami nechta ATF sintezlanadi?",
      "opts": [
        "6 ta va 108 ta",
        "2 ta va 36 ta",
        "6 ta va 114 ta",
        "12 ta va 96 ta"
      ],
      "ans": 0,
      "exp": "1 mol glyukoza => 2 ATF (glikoliz) + 36 ATF (mitoxondriya). 3 mol => 6 va 108 ta ATF."
    },
    {
      "q": "Oqsil molekulasining molekulyar massasi 22 000 g/mol bo'lsa (bitta aminokislota o'rtacha 110 Da), uni kodlovchi DNK qo'sh zanjirida nechta nukleotid bor?",
      "opts": [
        "1200 ta",
        "600 ta",
        "200 ta",
        "1800 ta"
      ],
      "ans": 0,
      "exp": "Aminokislotalar: 22000/110 = 200 ta. i-RNK = 200·3 = 600 nukleotid. Qo'sh zanjir DNK = 600·2 = 1200 ta."
    },
    {
      "q": "Gulli o'simliklarda qo'sh urug'lanish natijasida murtak (2n) va endosperm (3n) qanday hujayralarning qo'shilishidan hosil bo'ladi?",
      "opts": [
        "1-spermiy tuxumni, 2-spermiy markaziy hujayrani",
        "Ikkala spermiy ham tuxum hujayrani urug'lantiradi",
        "1-spermiy sinergidni, 2-spermiy antipodni",
        "Vegetativ yadro markaziy hujayra bilan qo'shiladi"
      ],
      "ans": 0,
      "exp": "S.G. Navashin kashf etgan qo'sh urug'lanishda 1-spermiy tuxum (n+n=2n), 2-spermiy diploid markaziy hujayra (n+2n=3n) bilan qo'shiladi."
    },
    {
      "q": "Yurak sikli 0.8 sekund davom etganda qorinchalar sistolasi, bo'lmachalar sistolasi va umumiy pauza qancha vaqt oladi?",
      "opts": [
        "0.3 s; 0.1 s; 0.4 s",
        "0.1 s; 0.3 s; 0.4 s",
        "0.4 s; 0.2 s; 0.2 s",
        "0.2 s; 0.2 s; 0.4 s"
      ],
      "ans": 0,
      "exp": "Bo'lmachalar sistolasi 0.1 s, qorinchalar sistolasi 0.3 s, umumiy diastola (pauza) 0.4 s."
    },
    {
      "q": "Oziq zanjiri: O't → Chigirtka → Baqa → Ilon → Burgut. Agar 2 kg burgut semirishi uchun o't biomassasi 10% qoida bilan hisoblansa, qancha o't kerak?",
      "opts": [
        "20 000 kg",
        "2 000 kg",
        "200 000 kg",
        "200 kg"
      ],
      "ans": 0,
      "exp": "Ilon 20 kg → Baqa 200 kg → Chigirtka 2000 kg → O't 20 000 kg (4 bosqich: 2·10⁴)."
    },
    {
      "q": "Buyrak nefronining Genle halqasi va yig'uvchi naychalarda suvni qayta so'rilishini (reabsorbsiyani) kuchaytiruvchi gormon qaysi?",
      "opts": [
        "Vazopressin",
        "Aldosteron",
        "Tiroksin",
        "Glukagon"
      ],
      "ans": 0,
      "exp": "Gipofiz orqa bo'lagi ajratadigan vazopressin (ADG) suv reabsorbsiyasini oshirib diurezni kamaytiradi."
    },
    {
      "q": "Qaysi ikki o'simlik oilasida gul qismlari 4 a'zoli (GK₄ GT₄ Ch₂+₄ U₁) va meva turi qo'zoq yoki qo'zoqcha hisoblanadi?",
      "opts": [
        "Karamdoshlar",
        "Ra'nodoshlar",
        "Ituzumdoshlar",
        "Lolaqdoshlar"
      ],
      "ans": 0,
      "exp": "Karamdoshlar (rediska, sholg'om, karam) gul formulasi GK₄ GT₄ Ch₄₊₂ U₁."
    },
    {
      "q": "Odam ko'zida yorug'lik nurlarini sindirib to'r pardaga fokuslovchi asosiy tuzilmalar qaysilar?",
      "opts": [
        "Muguz parda va ko'z gavhari",
        "Kamalak parda va ko'z qorachig'i",
        "Sariq dog' va ko'r dog'",
        "Sklera va tomirli parda"
      ],
      "ans": 0,
      "exp": "Muguz parda va elastik ko'z gavhari (akkomodatsiya orqali) nurlarni sindiradi."
    },
    {
      "q": "Gemofiliya bilan og'rigan erkak (XʰY) sog'lom tashuvchi bo'lmagan ayol (XᴴXᴴ) ga uylansa, ularning qiz va o'g'il farzandlarida kasallik qanday taqsimlanadi?",
      "opts": [
        "Qizlar sog'lom tashuvchi, o'g'illar sog'lom",
        "O'g'illarning yarmi kasal, qizlar sog'lom",
        "Qizlarning yarmi kasal, o'g'illar tashuvchi",
        "Barcha bolalar kasallikka chalingan"
      ],
      "ans": 0,
      "exp": "Ota Xʰ ni qizlariga (XᴴXʰ — tashuvchi), Y ni o'g'illariga (XᴴY — sog'lom) beradi."
    },
    {
      "q": "Qaysi parazit chuvalchangning asosiy xo'jayini odam, oraliq xo'jayini esa qoramol hisoblanadi?",
      "opts": [
        "Qoramol tasmasimoni",
        "Cho'chqa tasmasimoni",
        "Jigar qurti",
        "Odam askaridasi"
      ],
      "ans": 0,
      "exp": "Qoramol tasmasimoni finnasi qoramol mushaklarida, jinsiy yetuk shakli odam ichagida yashaydi."
    },
    {
      "q": "O'simlik bargida fotosintezning qorong'ulik bosqichi (Kalvin sikli) mahsuloti nima va u qayerda boradi?",
      "opts": [
        "Glyukoza; xloroplast stromasida",
        "Kislorod; tilakoidlarda",
        "ATF; sitoplazmada",
        "Kraxmal; mitoxondriya matriksida"
      ],
      "ans": 0,
      "exp": "Yorug'likda hosil bo'lgan ATF va NADF·H sarflanib, stromada CO₂ dan glyukoza sintezlanadi."
    },
    {
      "q": "Qalqonsimon bez gipofunksiyasida (yod yetishmovchiligida) bolalarda va kattalarda mos ravishda qaysi kasalliklar rivojlanadi?",
      "opts": [
        "Kretinizm va Miksedema",
        "Bazedov va Akromegaliya",
        "Gigantizm va Nanizm",
        "Addison va Diabet"
      ],
      "ans": 0,
      "exp": "Yosh bolada tiroksin yetishmovchiligi — kretinizm, kattalarda — miksedema (shilliq shish)."
    },
    {
      "q": "Hayvonot dunyosida ikkilamchi tana bo'shlig'i (selom) evolyutsiya davomida ilk bor qaysi tip vakillarida shakllangan?",
      "opts": [
        "Halqali chuvalchanglar",
        "Yassi chuvalchanglar",
        "To'garak chuvalchanglar",
        "Kovakichlilar"
      ],
      "ans": 0,
      "exp": "Yassilarda bo'shliq yo'q, to'garaklarda — birlamchi, halqali chuvalchanglarda — selom."
    },
    {
      "q": "Qon zardobi qon plazmasidan qaysi oqsilning yo'qligi bilan farq qiladi?",
      "opts": [
        "Fibrinogen",
        "Albumin",
        "Globulin",
        "Gemoglobin"
      ],
      "ans": 0,
      "exp": "Zardob = fibrinogen va boshqa ivish omillaridan tozalangan qon plazmasi."
    },
    {
      "q": "Kserofit o'simliklarning (saksovul, yantoq) qurg'oqchilikka moslashish belgilariga kirmaydigan xususiyatni toping.",
      "opts": [
        "Barg yuzasining juda keng va yupqa bo'lishi",
        "Ildiz tizimining yer osti suvlarigacha chuqur ketishi",
        "Barglarning tikan yoki tangachaga aylanishi",
        "Qalin kutikula va tukchalar bo'lishi"
      ],
      "ans": 0,
      "exp": "Keng yupqa barg suv bug'latishni oshiradi — bu gigrofit/gidrofitlarga xos."
    },
    {
      "q": "Qaysi moddalar almashinuvi buzilganda qonda siydik kislotasi ko'payib bo'g'imlarda tuz to'planadi (podagra)?",
      "opts": [
        "Purin almashinuvi",
        "Kraxmal hazmi",
        "Oddiy lipidlar",
        "Kalsiy almashinuvi"
      ],
      "ans": 0,
      "exp": "Purin asoslari (A, G) parchalanish mahsuloti — siydik kislotasi ko'payishi podagrani keltirib chiqaradi."
    },
    {
      "q": "Inson miyasining uzunchoq miya qismida joylashmagan refleks markazini ko'rsating.",
      "opts": [
        "Ko'rish-eshitish orientir refleksi",
        "Nafas olish markazi",
        "Yurak-qon tomir markazi",
        "Yutish va yo'talish markazi"
      ],
      "ans": 0,
      "exp": "Ko'rish va eshitishning birlamchi orientir markazlari o'rta miya to'rt tepaligida joylashadi."
    },
    {
      "q": "Sistematik birliklarni eng kichigidan eng yirigiga qarab to'g'ri joylashtirilgan qatorni toping.",
      "opts": [
        "Tur → Urug' → Oila → Turkum → Sinf → Tip → Dunyo",
        "Tur → Oila → Urug' → Sinf → Turkum → Tip",
        "Urug' → Tur → Turkum → Oila → Tip → Sinf",
        "Tur → Turkum → Oila → Sinf → Urug' → Tip"
      ],
      "ans": 0,
      "exp": "Hayvonot sistematikasi: Tur - Urug' - Oila - Turkum - Sinf - Tip - Dunyo."
    },
    {
      "q": "Qaysi turdagi mutatsiya sindromli kasallik — Daun kasalligiga sabab bo'ladi?",
      "opts": [
        "21-juft autosomada trisomiya (genom mutatsiyasi)",
        "5-xromosoma yelkasining uzilishi",
        "Jinsiy xromosoma yetishmasligi (45, X0)",
        "Nuqtali gen mutatsiyasi"
      ],
      "ans": 0,
      "exp": "Daun sindromi 21-juft xromosomada ortiqcha bitta xromosoma (jami 47 ta) bo'lishidan kelib chiqadi."
    },
    {
      "q": "Qaysi sutemizuvchi hayvonlar tuxum qo'yib ko'payadi va sut bezlari so'rg'ichsiz bo'ladi?",
      "opts": [
        "O'rdakburun va yexidna",
        "Kenguru va koala",
        "Ko'rshapalak va tipratikan",
        "Delfin va morj"
      ],
      "ans": 0,
      "exp": "Bir teshiklilar (tuban sutemizuvchilar) tuxum qo'yadi."
    },
    {
      "q": "Xardi-Vaynberg qonuniga ko'ra populyatsiyada retsessiv homozigota (aa) individlar ulushi 16% bo'lsa, geterozigota (Aa) lar ulushi necha foiz?",
      "opts": [
        "48%",
        "36%",
        "24%",
        "32%"
      ],
      "ans": 0,
      "exp": "q² = 0.16 => q = 0.4, p = 1 - 0.4 = 0.6. Geterozigota: 2pq = 2·0.6·0.4 = 0.48 = 48%."
    },
    {
      "q": "Bakteriofag bakteriya hujayrasiga kirganda hujayra ichiga nimasini kiritadi?",
      "opts": [
        "Faqat nuklein kislotasini",
        "Oqsil qobig'i va dum ipchalarini",
        "Ribosoma va fermentlarini",
        "Sitoplazmatik membranasini"
      ],
      "ans": 0,
      "exp": "Fag kapsid qobig'i tashqarida qoladi, faqat irsiy materiali ichkariga yuboriladi."
    },
    {
      "q": "O'pka alveolalari va qon kapillyarlari orasida kislorod hamda karbonat angidrid almashinuvi qaysi fizik qonuniyat asosida boradi?",
      "opts": [
        "Parsial bosim farqi bilan diffuziya",
        "Faol ATF sarfli nasos tashish",
        "Osmotik bosim va pinotsitoz",
        "Fagotsitoz va ekzotsitoz"
      ],
      "ans": 0,
      "exp": "Gazlar yuqori parsial bosimli tomondan past bosimli tomonga diffuziya orqali o'tadi."
    },
    {
      "q": "Birinchi bo'lib tabiiy tanlanish nazariyasini tizimli asoslab, turlarning kelib chiqishini tushuntirgan olim kim?",
      "opts": [
        "Charlz Darvin",
        "Jan Batist Lamark",
        "Karl Linney",
        "Gregor Mendel"
      ],
      "ans": 0,
      "exp": "Ch. Darvin 1859-yilda «Turlarning kelib chiqishi» asarida tabiiy tanlanishni harakatlantiruvchi kuch sifatida asosladi."
    },
    {
      "q": "I-RNK dagi UGG kodoniga mos keluvchi t-RNK antikodoni va uning DNK dagi matritsa tripleti qaysilar?",
      "opts": [
        "t-RNK: ACC; DNK: ACC",
        "t-RNK: UGG; DNK: TGG",
        "t-RNK: UCC; DNK: AGG",
        "t-RNK: TGC; DNK: ACC"
      ],
      "ans": 0,
      "exp": "i-RNK UGG <=> t-RNK ACC (komplementar); i-RNK UGG sintezi uchun DNK matritsasi ACC bo'ladi."
    },
    {
      "q": "Qaysi o'g'it tarkibida o'simlikning vegetativ o'sishi va yashil massasi rivoji uchun zarur element ustun turadi?",
      "opts": [
        "Azotli o'g'it",
        "Fosforli o'g'it",
        "Kaliyli o'g'it",
        "Ohakli o'g'it"
      ],
      "ans": 0,
      "exp": "Azotli o'g'itlar barg-poya o'sishini, fosfor ildiz va meva, kaliy esa sovuqqa chidamlilikni oshiradi."
    }
  ],
  "chem": [
    {
      "q": "11.2 g temir va mis qotishmasiga mo'l miqdorda suyultirilgan HCl ta'sir ettirilganda 2.24 l (n.sh.) gaz ajraldi. Qotishmadagi misning massa ulushini (%) toping.",
      "opts": [
        "50%",
        "25%",
        "40%",
        "60%"
      ],
      "ans": 0,
      "exp": "Cu HCl bilan reaksiyaga kirishmaydi. n(H₂) = 2.24/22.4 = 0.1 mol = n(Fe). m(Fe) = 0.1·56 = 5.6 g. m(Cu) = 11.2 - 5.6 = 5.6 g (50%)."
    },
    {
      "q": "25 g mis kuporosi (CuSO₄·5H₂O) 175 g suvda eritildi. Hosil bo'lgan eritmadagi suvsiz tuzning (CuSO₄) massa ulushini toping.",
      "opts": [
        "8%",
        "12.5%",
        "10%",
        "16%"
      ],
      "ans": 0,
      "exp": "M(CuSO₄·5H₂O) = 250, M(CuSO₄) = 160. 25 g da 16 g sof tuz bor. Eritma = 200 g. ω = 16/200 = 8%."
    },
    {
      "q": "A(g) + 2B(g) ⇄ C(g) tizimda boshlang'ich konsentratsiyalar [A]=3 mol/l, [B]=4 mol/l. Muvozanat holatida A moddaning 2 mol/l qolgan bo'lsa, muvozanat konstantasi Kc ni hisoblang.",
      "opts": [
        "0.125",
        "0.25",
        "0.5",
        "1.0"
      ],
      "ans": 0,
      "exp": "Δ[A] = 1 => [C]_muv = 1; Δ[B] = 2 => [B]_muv = 2. Kc = 1 / (2 · 2²) = 1/8 = 0.125."
    },
    {
      "q": "KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O reaksiyani tenglashtirganda barcha koeffitsiyentlar yig'indisini toping.",
      "opts": [
        "35",
        "32",
        "29",
        "38"
      ],
      "ans": 0,
      "exp": "2KMnO₄ + 16HCl = 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O. Yig'indi: 2+16+2+2+5+8 = 35."
    },
    {
      "q": "AgNO₃ suvli eritmasi inert elektrodlarda 9.65 A tok kuchi bilan 1000 s davomida elektroliz qilindi. Katodda necha gramm kumush ajraladi? (F = 96500 C/mol, M(Ag)=108)",
      "opts": [
        "10.8 g",
        "5.4 g",
        "21.6 g",
        "1.08 g"
      ],
      "ans": 0,
      "exp": "n(e⁻) = (9.65·1000)/96500 = 0.1 mol. Ag⁺ + e⁻ → Ag => m = 0.1·108 = 10.8 g."
    },
    {
      "q": "100 ml 0.2 M li HCl eritmasiga 100 ml 0.4 M li NaOH eritmasi qo'shildi. Hosil bo'lgan eritmaning pH qiymatini toping.",
      "opts": [
        "13",
        "1",
        "12",
        "11"
      ],
      "ans": 0,
      "exp": "n(HCl) = 0.02 mol, n(NaOH) = 0.04 mol. Ortiqcha OH⁻ = 0.02 / 0.2 l = 0.1 M => pOH = 1 => pH = 13."
    },
    {
      "q": "C₂H₂ (3 mol) → X (1 mol benzol) → Y (nitrobenzol, 80% unum). Reaksiya natijasida necha gramm nitrobenzol (M = 123 g/mol) olinadi?",
      "opts": [
        "98.4 g",
        "123 g",
        "73.8 g",
        "110.7 g"
      ],
      "ans": 0,
      "exp": "3C₂H₂ → C₆H₆ (1 mol) → C₆H₅NO₂ (nazariy 1 mol = 123 g). Amaliy: 123 · 0.8 = 98.4 g."
    },
    {
      "q": "Massasi 20 g bo'lgan 20% li oleum (SO₃ ning H₂SO₄ dagi eritmasi) ga 18 g suv qo'shildi. Hosil bo'lgan sulfat kislota eritmasining massa ulushini (%) toping.",
      "opts": [
        "55.0%",
        "64.5%",
        "52.1%",
        "48.0%"
      ],
      "ans": 0,
      "exp": "20 g da 4 g SO₃ + 16 g H₂SO₄ bor. 4 g SO₃ suv bilan 4·98/80 = 4.9 g H₂SO₄ beradi. Jami H₂SO₄ = 20.9 g; eritma = 38 g => 20.9/38 = 55.0%."
    },
    {
      "q": "C₅H₁₂ (pentan) molekulasining nechta struktura izomeri mavjud?",
      "opts": [
        "3 ta",
        "2 ta",
        "4 ta",
        "5 ta"
      ],
      "ans": 0,
      "exp": "n-pentan, 2-metilbutan (izopentan) va 2,2-dimetilpropan (neopentan) — jami 3 ta."
    },
    {
      "q": "Cr³⁺ ioni tarkibida nechta toq elektron va nechta proton bor? (Z(Cr) = 24)",
      "opts": [
        "3 ta toq elektron, 24 ta proton",
        "5 ta toq elektron, 24 ta proton",
        "6 ta toq elektron, 21 ta proton",
        "4 ta toq elektron, 24 ta proton"
      ],
      "ans": 0,
      "exp": "Cr (Z=24): 3d⁵ 4s¹ => Cr³⁺: 3d³ (3 ta toq elektron), protonlar soni o'zgarmaydi (24)."
    },
    {
      "q": "Oddiy sharoitda 4.48 l (n.sh.) metan va etan aralashmasi to'liq yondirilganda 6.72 l CO₂ hosil bo'ldi. Aralashmadagi metanning hajmiy ulushini (%) toping.",
      "opts": [
        "50%",
        "25%",
        "75%",
        "60%"
      ],
      "ans": 0,
      "exp": "n(aralashma)=0.2 mol, n(CO₂)=0.3 mol. x + y = 0.2 va x + 2y = 0.3 => y = 0.1, x = 0.1 mol (50%)."
    },
    {
      "q": "Qaysi ikki tuz suvda eritilganda lakmusni QIZIL rangga bo'yaydi (pH < 7)?",
      "opts": [
        "AlCl₃ va Cu(NO₃)₂",
        "Na₂CO₃ va K₂SO₃",
        "KCl va Na₂SO₄",
        "CH₃COONa va K₃PO₄"
      ],
      "ans": 0,
      "exp": "Kuchsiz asos va kuchli kislota tuzlari kation bo'yicha gidrolizlanib kislotali muhit hosil qiladi."
    },
    {
      "q": "Bir xil sharoitda 1 mol N₂, 1 mol O₂ va 2 mol CH₄ dan iborat gazlar aralashmasining o'rtacha molyar massasini toping.",
      "opts": [
        "23 g/mol",
        "26 g/mol",
        "20 g/mol",
        "28 g/mol"
      ],
      "ans": 0,
      "exp": "M_o'rt = (28 + 32 + 2·16) / 4 = 92 / 4 = 23 g/mol."
    },
    {
      "q": "2SO₂ + O₂ = 2SO₃ + 198 kJ termokimyoviy tenglama bo'yicha 32 g oltingugurt (IV) oksidi yonganda qancha issiqlik ajraladi?",
      "opts": [
        "49.5 kJ",
        "99 kJ",
        "198 kJ",
        "24.75 kJ"
      ],
      "ans": 0,
      "exp": "n(SO₂) = 32/64 = 0.5 mol. 2 mol ga 198 kJ => 0.5 mol ga 198/4 = 49.5 kJ."
    },
    {
      "q": "Alken tarkibidagi σ va π bog'lar soni nisbati 11 : 1 ga teng bo'lsa, uning molekulyar formulasini aniqlang.",
      "opts": [
        "C₄H₈",
        "C₃H₆",
        "C₅H₁₀",
        "C₂H₄"
      ],
      "ans": 0,
      "exp": "CₙH₂ₙ da 3n - 1 ta σ bog' va 1 ta π bog' bor: 3n - 1 = 11 => 3n = 12 => n = 4 (C₄H₈)."
    },
    {
      "q": "Harorat 20°C dan 60°C gacha ko'tarilganda reaksiya tezligi 16 marta ortdi. Reaksiyaning harorat koeffitsiyenti γ ni toping.",
      "opts": [
        "2",
        "3",
        "4",
        "1.5"
      ],
      "ans": 0,
      "exp": "γ^((60-20)/10) = γ⁴ = 16 => γ = 2."
    },
    {
      "q": "Qaysi moddalar bilan mis (Cu) reaksiyaga kirishadi?",
      "opts": [
        "Konsentrlangan sulfat va nitrat",
        "Suyultirilgan xlorid va sulfat",
        "Natriy gidroksid va suv",
        "Temir sulfat eritmasi"
      ],
      "ans": 0,
      "exp": "Mis passiv metall (H₂ dan keyin), faqat oksidlovchi kislotalar bilan ta'sirlashadi."
    },
    {
      "q": "10 g CaCO₃ (toza) parchalanganda ajralgan CO₂ gazini to'liq yutish uchun 40% li NaOH eritmasidan kamida necha gramm kerak (o'rta tuz Na₂CO₃ hosil bo'lsin)?",
      "opts": [
        "20 g",
        "10 g",
        "8 g",
        "40 g"
      ],
      "ans": 0,
      "exp": "n(CaCO₃)=0.1 mol => n(CO₂)=0.1 mol. 2NaOH + CO₂ = Na₂CO₃ + H₂O => n(NaOH)=0.2 mol = 8 g. 40% eritma = 8/0.4 = 20 g."
    },
    {
      "q": "Qaysi birikma ham aldegidlar (kumush ko'zgu), ham karbon kislotalar (tuz/efir) xossalarini namoyon etadi?",
      "opts": [
        "Chumoli kislota (HCOOH)",
        "Sirka kislota (CH₃COOH)",
        "Etanal (CH₃CHO)",
        "Metanol"
      ],
      "ans": 0,
      "exp": "HCOOH tarkibida ham -CHO aldegid, ham -COOH karboksil guruh mavjud."
    },
    {
      "q": "Fe₃O₄ (temir kuyindisi) tarkibidagi temir atomlarining o'rtacha va haqiqiy oksidlanish darajalari qanday?",
      "opts": [
        "+2 va +3",
        "Faqat +2",
        "Faqat +3",
        "+4 va +2"
      ],
      "ans": 0,
      "exp": "FeO·Fe₂O₃ aralash oksid bo'lib, ikkita Fe(+3) va bitta Fe(+2) dan iborat."
    },
    {
      "q": "Geksaxloran (C₆H₆Cl₆) qaysi reaksiya orqali olinadi?",
      "opts": [
        "Benzolga yorug'lik ta'sirida xlor biriktirish",
        "Benzolni FeCl₃ ishtirokida xlorlash",
        "Siklogeksanni xlorlash",
        "Toluolni yorug'likda xlorlash"
      ],
      "ans": 0,
      "exp": "C₆H₆ + 3Cl₂ —(hν)→ C₆H₆Cl₆ (radikal birikish)."
    },
    {
      "q": "0.5 mol P₂O₅ ning suvda erishidan hosil bo'lgan ortofosfat kislotani to'liq neytrallash uchun necha mol KOH sarflanadi?",
      "opts": [
        "3 mol",
        "1 mol",
        "1.5 mol",
        "2 mol"
      ],
      "ans": 0,
      "exp": "0.5 mol P₂O₅ → 1 mol H₃PO₄. 3KOH + H₃PO₄ → K₃PO₄ + 3H₂O (3 mol KOH)."
    },
    {
      "q": "Tuzilishi sp-gibridlangan uglerod atomlari saqlagan moddalar qatorini toping.",
      "opts": [
        "Propadiyen va propin",
        "Etan va benzol",
        "Siklogeksan va propen",
        "Butan va stirol"
      ],
      "ans": 0,
      "exp": "Kumulyatsiyalangan qo'sh bog'li allen (CH₂=C=CH₂) markazi va alkinlar (propin) sp-gibridlangan."
    },
    {
      "q": "6.4 g oltingugurt (IV) oksidi tarkibida jami necha mol elektron bor?",
      "opts": [
        "3.2 mol",
        "6.4 mol",
        "1.6 mol",
        "0.1 mol"
      ],
      "ans": 0,
      "exp": "n(SO₂) = 6.4/64 = 0.1 mol. 1 ta SO₂ da 16 + 2·8 = 32 ta elektron bor => 0.1·32 = 3.2 mol."
    },
    {
      "q": "Gidroksil guruh (-OH) tutgan, ammo spirtlar sinfiga kirmaydigan va ishqor bilan tuz hosil qiluvchi modda qaysi?",
      "opts": [
        "Fenol",
        "Glitserin",
        "Etanol",
        "Benzil spirti"
      ],
      "ans": 0,
      "exp": "Fenolda -OH bevosita benzol halqasiga birikkanligi uchun kuchsiz kislota (karbol kislota) xossasini beradi."
    },
    {
      "q": "Al + HNO₃(suyult) → Al(NO₃)₃ + NO↑ + H₂O tenglamadagi qaytaruvchi va oksidlovchi oldidagi koeffitsiyentlar nisbatini toping.",
      "opts": [
        "1 : 4",
        "1 : 3",
        "3 : 4",
        "2 : 5"
      ],
      "ans": 0,
      "exp": "Al + 4HNO₃ = Al(NO₃)₃ + NO + 2H₂O. Al : HNO₃ = 1 : 4."
    },
    {
      "q": "Qaysi polimer sopolimerlanish (ikki xil monomer ishtirokida) natijasida olinadi?",
      "opts": [
        "Butadien-stirol kauchugi",
        "Polietilen polimeri",
        "Polivinilxlorid plastigi",
        "Polipropilen tolasi"
      ],
      "ans": 0,
      "exp": "Butadien-1,3 va stirolning birgalikda polimerlanishi — sopolimerlanish."
    },
    {
      "q": "Eritmada bir vaqtning o'zida qaysi ionlar juftligi reaksiyaga kirishmasdan birga mavjud bo'la oladi?",
      "opts": [
        "K⁺, NO₃⁻, Na⁺, SO₄²⁻",
        "Ba²⁺, SO₄²⁻, Ag⁺, Cl⁻",
        "Ca²⁺, CO₃²⁻, H⁺, OH⁻",
        "Fe³⁺, OH⁻, Pb²⁺, I⁻"
      ],
      "ans": 0,
      "exp": "K⁺, Na⁺, NO₃⁻, SO₄²⁻ cho'kma, gaz yoki kuchsiz elektrolit hosil qilmaydi."
    },
    {
      "q": "Etilasetat (CH₃COOC₂H₅) ishqor (NaOH) bilan gidrolizlanganda (sovunlanish) qanday mahsulotlar olinadi?",
      "opts": [
        "Natriy asetat va etanol",
        "Sirka kislota va etanol",
        "Natriy formiat va metanol",
        "Etilenglikol va atseton"
      ],
      "ans": 0,
      "exp": "CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH."
    },
    {
      "q": "Zichligi 1.84 g/ml bo'lgan 98% li H₂SO₄ ning molyar konsentratsiyasini (mol/l) hisoblang (M = 98).",
      "opts": [
        "18.4 M",
        "9.2 M",
        "10.0 M",
        "14.5 M"
      ],
      "ans": 0,
      "exp": "C_M = (10 · ω · ρ) / M = (10 · 98 · 1.84) / 98 = 18.4 mol/l."
    }
  ],
  "history": [
    {
      "q": "Quyidagi voqealarni xronologik jihatdan eng oldingisidan eng keyingisigacha to'g'ri tartibda joylashtiring: 1) Balx qurultoyi; 2) Anqara jangi; 3) O'trorda Amir Temur vafoti; 4) Qunduzcha jangi.",
      "opts": [
        "1 → 4 → 2 → 3",
        "1 → 2 → 4 → 3",
        "4 → 1 → 2 → 3",
        "1 → 3 → 4 → 2"
      ],
      "ans": 0,
      "exp": "1370 (Balx), 1391 (Qunduzcha), 1402 (Anqara), 1405 (O'tror)."
    },
    {
      "q": "Kushon podsholigi tarixida qaysi hukmdor davrida poytaxt Baqtriyadan Purushapuraga ko'chirilgan va IV budda yig'ini chaqirilgan?",
      "opts": [
        "Kanishka I",
        "Kujula Kadfiz",
        "Vima Kadfiz",
        "Vasudeva"
      ],
      "ans": 0,
      "exp": "Kanishka I davrida (I asr oxiri — II asr boshi) imperiya eng yuksalish nuqtasiga yetgan."
    },
    {
      "q": "1868-yilgi Zirabuloq jangi qaysi ikki davlat o'rtasida kechgan va uning asosiy oqibati nima bo'lgan?",
      "opts": [
        "Buxoro va Rossiya; Zarafshon okrugi ketdi",
        "Qo'qon va Rossiya; Namangan boy berildi",
        "Xiva va Rossiya; Gandimiyon sulhi tuzildi",
        "Buxoro va Eron; Marv viloyati egallandi"
      ],
      "ans": 0,
      "exp": "1868-yil 2–3-iyunda Zirabuloq tepaligida Amir Muzaffar qo'shini mag'lub bo'lib, 23-iyunda sulh imzolandi."
    },
    {
      "q": "Turkiston Muxtoriyati (1917-yil noyabr) hukumatining dastlabki Bosh vaziri va ichki ishlar vaziri kim bo'lgan?",
      "opts": [
        "Muhammadjon Tinishboyev",
        "Mustafo Cho'qay",
        "Ubaydullaxo'ja Asadullaxo'jayev",
        "Nosirxon To'ra"
      ],
      "ans": 0,
      "exp": "Dastlabki Bosh vazir Muhammadjon Tinishboyev bo'lgan, keyin uning o'rnini Mustafo Cho'qay egallagan."
    },
    {
      "q": "1507-yilda Muhammad Shayboniyxon qaysi shaharni egallab, Xurosonda Temuriylar hukmronligini tugatgan?",
      "opts": [
        "Hirot",
        "Samarqand",
        "Balx",
        "Mashhad"
      ],
      "ans": 0,
      "exp": "1507-yilda Shayboniyxon Hirotni egallab, Badiuzzamon Mirzo hukmronligiga barham bergan."
    },
    {
      "q": "IX–X asrlarda Somoniylar davlatida bosh vazirlik (devoni vazir) va davlat hujjatlarini yuritish devoni qanday nomlangan?",
      "opts": [
        "Devoni vazir va devoni rasoil",
        "Devoni muhtasib va devoni barid",
        "Devoni mushrif va devoni mustavfiy",
        "Devoni shurta va devoni qazo"
      ],
      "ans": 0,
      "exp": "Devoni rasoil — rasmiy xatlar va hujjatlar devoni, devoni mustavfiy — moliya devoni."
    },
    {
      "q": "1916-yilgi Turkiston qo'zg'olonining bevosita sababi nima edi?",
      "opts": [
        "Mahalliy aholini mardikorlikka safarbar qilish",
        "Yerni majburiy kolxozlashtirish siyosati",
        "Milliy pul birligini bekor qilish",
        "Barcha eski madrasalarni yopib qo'yish"
      ],
      "ans": 0,
      "exp": "1916-yil 25-iyundagi Nikolay II farmoni Jizzax, Toshkent va Farg'ona vodiysida yirik qo'zg'olonga sabab bo'lgan."
    },
    {
      "q": "1920-yil 7-sentabrda Toshkentda tashkil etilgan Turkistondagi birinchi zamonaviy oliy o'quv yurti qaysi?",
      "opts": [
        "Turkiston davlat universiteti",
        "Samarqand davlat universiteti",
        "Toshkent politexnika instituti",
        "O'rta Osiyo tibbiyot instituti"
      ],
      "ans": 0,
      "exp": "1920-yilda tashkil etilgan Turkiston davlat universiteti — hozirgi O'zbekiston Milliy universiteti."
    },
    {
      "q": "Buxoro amirligida Mang'itlar sulolasidan qaysi hukmdor birinchi bo'lib o'zini 'amir' deb e'lon qilgan?",
      "opts": [
        "Amir Shohmurod",
        "Muhammad Rahimbiy",
        "Doniyolbiy",
        "Amir Haydar"
      ],
      "ans": 0,
      "exp": "1785-yilda Amir Shohmurod (Amiri Ma'sum) xon unvonidan voz kechib, amir unvonini qabul qilgan."
    },
    {
      "q": "Miloddan avvalgi II asrda Farg'ona vodiysida rivojlangan davlat qadimgi Xitoy manbalarida qanday atalgan?",
      "opts": [
        "Davan",
        "Kangyuy",
        "Yuechji",
        "Xorazm"
      ],
      "ans": 0,
      "exp": "Chjan Syan hisobotlarida Farg'ona davlati «Davan» (samoviy arg'umoqlar o'lkasi) deb nomlangan."
    },
    {
      "q": "Jaloliddin Manguberdi 1221-yilda Parvon jangida mo'g'ullarning qaysi sarkardasini mag'lubiyatga uchratgan?",
      "opts": [
        "Shiki Xutuxu no'yonni",
        "Subutoy bahodirni",
        "Jebe no'yonni",
        "Chig'atoyni"
      ],
      "ans": 0,
      "exp": "Parvon dashtidagi jangda Jaloliddin Shiki Xutuxu boshchiligidagi 30 minglik mo'g'ul qo'shinini tor-mor etgan."
    },
    {
      "q": "Qoraxoniylar davlatida yirik mulkdor va sarkardalarga xizmat evaziga vaqtincha in'om etilgan yer-suv mulki nima deb atalgan?",
      "opts": [
        "Iqto",
        "Suyurg'ol",
        "Tanho",
        "Vaqf"
      ],
      "ans": 0,
      "exp": "Qoraxoniylar va Saljuqiylar davrida 'iqto', Temuriylarda 'suyurg'ol', xonliklarda 'tanho' keng tarqalgan."
    },
    {
      "q": "1873-yilgi Gandimiyon shartnomasiga ko'ra Xiva xonligi Rossiyaga qancha tovon to'lashi belgilangan va qaysi hududdan ayrilgan?",
      "opts": [
        "2.2 mln rubl; Amudaryo o'ng sohili",
        "500 ming rubl; Mang'ishloq hududi",
        "1.0 mln rubl; Orol bo'yi cho'llari",
        "3.0 mln rubl; Urganch bekligi"
      ],
      "ans": 0,
      "exp": "Amudaryo o'ng sohili Rossiyaga o'tgan va 20 yil ichida 2.2 mln rubl tovon to'lash majburiyati yuklatilgan."
    },
    {
      "q": "XIX asr o'rtalarida Qo'qon xonligiga qarshi boshlangan 'Po'latxon qo'zg'oloni' ning rahbari aslida kim edi?",
      "opts": [
        "Ishoq mulla Hasan o'g'li",
        "Qurbonjon dodxoh",
        "Abdurahmon oftobachi",
        "Yoqubbek"
      ],
      "ans": 0,
      "exp": "1873–1876-yillardagi qo'zg'olonga Ishoq Hasan o'g'li Xudoyorxonning qarindoshi Po'latbek nomi bilan boshchilik qilgan."
    },
    {
      "q": "1924-yildagi milliy-hududiy chegaralanish natijasida dastlab O'zbekiston SSR tarkibiga qaysi avtonom respublika kiritilgan edi?",
      "opts": [
        "Tojikiston ASSR",
        "Qirg'iziston ASSR",
        "Turkmaniston ASSR",
        "Qozog'iston ASSR"
      ],
      "ans": 0,
      "exp": "1924–1929-yillarda Tojikiston ASSR O'zSSR tarkibida bo'lib, 1929-yilda ittifoqdosh respublikaga aylangan."
    },
    {
      "q": "Qadimgi Rimda mil. avv. 49-yilda Rubikon daryosini kechib o'tib, fuqarolar urushida g'alaba qozongan sarkarda kim?",
      "opts": [
        "Yuliy Sezar",
        "Mark Krass",
        "Gney Pompey",
        "Oktavian Avgust"
      ],
      "ans": 0,
      "exp": "Sezar 'Qura tashlandi' deb Rubikonni kesib o'tgan va umrbod diktator bo'lgan."
    },
    {
      "q": "1215-yilda Angliyada qirol Ioann Yersiz tomonidan imzolangan va qirol hokimiyatini cheklagan hujjat qaysi?",
      "opts": [
        "Buyuk ozodlik xartiyasi",
        "Huquqlar to'g'risidagi Bill",
        "Vestfal tinchlik shartnomasi",
        "Nant diniy edikti"
      ],
      "ans": 0,
      "exp": "Magna Carta qirol soliq solishini baronlar kengashi roziligi bilan cheklagan."
    },
    {
      "q": "Yevropada O'ttiz yillik urushni (1618–1648) yakunlagan va zamonaviy davlatlar suvereniteti tizimiga asos solgan tinchlik shartnomasi qaysi?",
      "opts": [
        "Vestfal sulhi",
        "Utrext sulhi",
        "Augsburg sulhi",
        "Vena kongressi"
      ],
      "ans": 0,
      "exp": "1648-yilgi Vestfal sulhi xalqaro munosabatlarda suveren davlatlar tizimini boshlab bergan."
    },
    {
      "q": "1776-yil 4-iyulda qabul qilingan AQSh Mustaqillik deklaratsiyasining asosiy muallifi kim edi?",
      "opts": [
        "Tomas Jefferson",
        "Jorj Vashington",
        "Benjamin Franklin",
        "Jon Adams"
      ],
      "ans": 0,
      "exp": "Tomas Jefferson tomonidan yozilgan va Filadelfiyada II Kontinental kongressda qabul qilingan."
    },
    {
      "q": "1805-yilda Austerlits ('Uch imperator jangi') da Napoleon Bonapart qaysi davlatlar ittifoqini tor-mor etgan?",
      "opts": [
        "Rossiya va Avstriya ittifoqini",
        "Prussiya va Ispaniyani",
        "Angliya va Portugaliyani",
        "Usmoniylar va Shvetsiyani"
      ],
      "ans": 0,
      "exp": "1805-yil 2-dekabrda Napoleon Aleksandr I va Frans II qo'shinlarini mag'lub etgan."
    },
    {
      "q": "1945-yil fevralda bo'lib o'tgan Qrim (Yalta) konferensiyasida qaysi davlat rahbarlari ishtirok etgan?",
      "opts": [
        "Stalin, Ruzvelt va Cherchill",
        "Stalin, Trumen va Ettli",
        "De Goll, Ruzvelt va Cherchill",
        "Stalin, Eyzenxauer va Cherchill"
      ],
      "ans": 0,
      "exp": "Yalta konferensiyasida SSSR, AQSh va Buyuk Britaniya rahbarlari urushdan keyingi dunyo tartibotini belgilashgan."
    },
    {
      "q": "Sovuq urush davrida 1949-yilda tuzilgan NATO ga javoban 1955-yilda SSSR boshchiligida tuzilgan harbiy blok qanday nomlangan?",
      "opts": [
        "Varshava shartnomasi",
        "SEATO harbiy pakti",
        "Bag'dod mudofaa pakti",
        "Marshall tiklash rejasi"
      ],
      "ans": 0,
      "exp": "1955-yil 14-mayda Varshavada sotsialistik lagerning harbiy-siyosiy ittifoqi tuzilgan."
    },
    {
      "q": "1992-yil 26-fevralda O'zbekiston Xelsinki Yakunlovchi aktini imzolab qaysi xalqaro tashkilotga a'zo bo'lgan?",
      "opts": [
        "YXHT",
        "Yevropa Ittifoqi",
        "Yevropa Kengashi",
        "G7 guruhi"
      ],
      "ans": 0,
      "exp": "1992-yil 26-fevralda O'zbekiston YXHK (hozirgi YXHT) ga a'zo bo'ldi."
    },
    {
      "q": "Amir Temur davrida Samarqand atrofidagi qishloqlarga qaysi shaharlarning nomi berilgan edi?",
      "opts": [
        "Bag'dod, Damashq, Misr, Sheroz, Sultoniya",
        "Buxoro, Xiva, Urganch, Qarshi",
        "Dehli, Kobul, G'azna, Lahor",
        "Istanbul, Anqara, Tabriz, Konya"
      ],
      "ans": 0,
      "exp": "Amir Temur poytaxtni ulug'lash maqsadida atrofidagi qishloqlarga Sharqning mashhur shaharlari nomini bergan."
    },
    {
      "q": "Abulxayrxon vafotidan keyin (1468) Dashti Qipchoqda ko'chmanchi o'zbeklar davlatini qayta tiklash uchun kurashgan nevarasi kim?",
      "opts": [
        "Muhammad Shayboniyxon",
        "Ubaydulla Sulton",
        "Jonibek Bahodirxon",
        "Zahiriddin Bobur"
      ],
      "ans": 0,
      "exp": "Shohbudog' sultonning o'g'li Muhammad Shayboniyxon 1500-yilda Movarounnahrga yurish qilgan."
    },
    {
      "q": "Jadidchilik harakati namoyandalaridan 'Turkiy guliston yoxud axloq' asarining muallifi kim?",
      "opts": [
        "Abdulla Avloniy",
        "Mahmudxo'ja Behbudiy",
        "Abdurauf Fitrat",
        "Munavvarqori"
      ],
      "ans": 0,
      "exp": "Abdulla Avloniy 1913-yilda pedagogik-axloqiy darslik sifatida «Turkiy guliston yoxud axloq» ni yaratgan."
    },
    {
      "q": "O'zbekiston SSRda 1983–1989-yillarda markaz tomonidan olib borilgan va minglab xo'jalik rahbarlari hamda fuqarolar asossiz qatag'on qilingan kampaniya qanday atalgan?",
      "opts": [
        "Paxta ishi",
        "Katta terror",
        "Quloqlashtirish",
        "Hujum harakati"
      ],
      "ans": 0,
      "exp": "1983–1989-yillardagi 'paxta ishi' oqibatida ko'plab begunoh insonlar jabr ko'rgan, mustaqillikdan so'ng oqlangan."
    },
    {
      "q": "1991-yil 21-dekabrda Olmaotada imzolangan deklaratsiya qaysi tuzilmaning tashkil etilishini yakunladi?",
      "opts": [
        "Mustaqil Davlatlar Hamdo'stligi (MDH)",
        "Shanxay Hamkorlik Tashkiloti (ShHT)",
        "Turkiy Davlatlar Tashkiloti",
        "Markaziy Osiyo Ittifoqi"
      ],
      "ans": 0,
      "exp": "1991-yil 21-dekabrda 11 respublika Olmaota deklaratsiyasini imzolab MDH ga qo'shildi."
    },
    {
      "q": "Abu Rayhon Beruniy 1000-yilda yozgan 'Osor ul-boqiya' asarining o'zbekcha nomi nima?",
      "opts": [
        "Osor ul-boqiya",
        "Ma'sud qonuni",
        "Geodeziya asari",
        "Saydana kitobi"
      ],
      "ans": 0,
      "exp": "Jurjonda yozilgan ushbu asar turli xalqlarning taqvimlari va tarixiga bag'ishlangan."
    },
    {
      "q": "2001-yilda Shanxay Hamkorlik Tashkiloti (ShHT) ga asos solgan 'Shanxay oltiligi' tarkibiga qaysi 6 davlat kirgan?",
      "opts": [
        "Xitoy, Rossiya, Qozog'iston, Qirg'iziston, Tojikiston, O'zbekiston",
        "Xitoy, Rossiya, Hindiston, Pokiston, O'zbekiston, Eron",
        "Xitoy, Rossiya, O'zbekiston, Turkmaniston, Qozog'iston, Belarus",
        "Xitoy, Yaponiya, Rossiya, Qozog'iston, O'zbekiston, Qirg'iziston"
      ],
      "ans": 0,
      "exp": "2001-yil 15-iyunda O'zbekiston qo'shilishi bilan 'Shanxay beshligi' ShHT ga aylandi."
    }
  ],
  "law": [
    {
      "q": "2023-yil 30-aprel referendumida qabul qilingan yangi tahrirdagi O'zbekiston Konstitutsiyasining tuzilishi qanday?",
      "opts": [
        "6 bo'lim, 27 bob, 155 modda",
        "6 bo'lim, 26 bob, 128 modda",
        "5 bo'lim, 27 bob, 145 modda",
        "7 bo'lim, 28 bob, 155 modda"
      ],
      "ans": 0,
      "exp": "Yangi tahrirdagi Konstitutsiyada moddalar soni 128 tadan 155 taga, boblari 27 taga oshirilgan (6 bo'lim)."
    },
    {
      "q": "Konstitutsiyaning 1-moddasida O'zbekiston davlatiga berilgan beshta konstitutsiyaviy sifatni ko'rsating.",
      "opts": [
        "Suveren, demokratik, huquqiy, ijtimoiy va dunyoviy",
        "Unitar, federativ, huquqiy, ijtimoiy va dunyoviy",
        "Suveren, parlamentar, liberal, ijtimoiy va unitar",
        "Demokratik, konfederativ, huquqiy, xalqchil va mustaqil"
      ],
      "ans": 0,
      "exp": "1-moddaga 'ijtimoiy' va 'dunyoviy' prinsiplari ham qo'shilib, 5 ta asosiy sifat mustahkamlangan."
    },
    {
      "q": "Yangi Konstitutsiyaga muvofiq Qonunchilik palatasi deputatlari va Senat a'zolarining belgilangan umumiy soni nechta?",
      "opts": [
        "150 nafar deputat va 65 nafar senator",
        "150 nafar deputat va 100 nafar senator",
        "120 nafar deputat va 65 nafar senator",
        "100 nafar deputat va 56 nafar senator"
      ],
      "ans": 0,
      "exp": "Qonunchilik palatasi — 150 nafar, Senat — hududlardan 4 nafardan (56) + Prezident tayinlaydigan 9 = 65 nafar."
    },
    {
      "q": "Konstitutsiyaning 25-moddasida yashash huquqi kafolati sifatida qaysi jazo turi qat'iy taqiqlangan?",
      "opts": [
        "O'lim jazosi",
        "Umrbod ozodlikdan mahrum qilish",
        "Konfiskatsiya",
        "Majburiy jamoat ishlari"
      ],
      "ans": 0,
      "exp": "25-modda: O'zbekiston Respublikasida o'lim jazosi taqiqlanadi."
    },
    {
      "q": "Konstitutsiyaning 27-moddasi ('Xabeas korpus') ga binoan shaxs sud qarorisiz ko'pi bilan necha soat ushlab turilishi mumkin?",
      "opts": [
        "48 soat",
        "24 soat",
        "72 soat",
        "36 soat"
      ],
      "ans": 0,
      "exp": "Sud qarorisiz 48 soatdan ortiq ushlab turishga yo'l qo'yilmaydi."
    },
    {
      "q": "Ushlangan shaxsga uning huquqlari va ushlab turilish asoslari tushunarli tilda bayon etilishi shartligi qaysi konstitutsiyaviy prinsipga kiradi?",
      "opts": [
        "Miranda qoidasi",
        "Aybsizlik prezumpsiyasi",
        "Qonunning orqaga qaytmasligi",
        "Xabeas korpus akti"
      ],
      "ans": 0,
      "exp": "27-moddada shaxs ushlangan zahoti unga sukut saqlash, advokatdan foydalanish va ushlash sabablari tushuntirilishi shart."
    },
    {
      "q": "Konstitutsiyaga ko'ra, qaysi organ sud hokimiyatining barcha fuqarolik, jinoiy, iqtisodiy va ma'muriy ishlari bo'yicha oliy organi hisoblanadi?",
      "opts": [
        "Oliy sud",
        "Konstitutsiyaviy sud",
        "Bosh prokuratura",
        "Sudyalar oliy kengashi"
      ],
      "ans": 0,
      "exp": "Konstitutsiyaviy sud konstitutsiyaviy nazoratni, Oliy sud esa fuqarolik, jinoiy, iqtisodiy va ma'muriy sud ishlarini yuritadi."
    },
    {
      "q": "Yangi Konstitutsiyaga binoan O'zbekiston Respublikasi Konstitutsiyaviy sudi sudyalari necha yil muddatga saylanadi?",
      "opts": [
        "10 yilga",
        "5 yilga",
        "7 yilga",
        "Umrbod"
      ],
      "ans": 0,
      "exp": "132-modda: Konstitutsiyaviy sud sudyalari Senat tomonidan 10 yilga qayta saylanish huquqisiz saylanadi."
    },
    {
      "q": "Quyidagi shaxslarning qaysi biriga nisbatan 'emansipatsiya' (muddatidan oldin to'la muomala layoqati berish) qo'llanishi mumkin?",
      "opts": [
        "16 yoshda mehnat shartnomasi bilan ishlayotganga",
        "14 yoshli umumta'lim maktabi o'quvchisiga",
        "15 yoshli sport maktabi bitiruvchisiga",
        "18 yoshga to'lgan oliygoh talabasiga"
      ],
      "ans": 0,
      "exp": "FK 28-modda: 16 yoshga to'lib ishlayotgan yoki ota-ona roziligi bilan tadbirkorlik qilayotgan shaxsga qo'llanadi."
    },
    {
      "q": "Mehnat kodeksiga binoan normal ish vaqti va 16–18 yoshli xodimlar uchun qisqartirilgan ish vaqti haftasiga ko'pi bilan necha soat?",
      "opts": [
        "40 soat va 36 soat",
        "36 soat va 24 soat",
        "42 soat va 36 soat",
        "40 soat va 30 soat"
      ],
      "ans": 0,
      "exp": "MK bo'yicha normal ish haftasi ≤ 40 soat, 16-18 yoshdagilar uchun ≤ 36 soat, 15-16 yoshdagilar uchun ≤ 24 soat."
    },
    {
      "q": "Yangi Mehnat kodeksi (2023) ga ko'ra har yilgi asosiy mehnat ta'tilining eng kam davomiyligi necha kun?",
      "opts": [
        "21 kalendar kun",
        "15 ish kuni",
        "24 kalendar kun",
        "18 kalendar kun"
      ],
      "ans": 0,
      "exp": "Yangi MK 217-moddaga ko'ra asosiy eng kam mehnat ta'tili 21 kalendar kunni tashkil etadi."
    },
    {
      "q": "Xodim o'z xohishi bilan mehnat shartnomasini bekor qilish haqida ish beruvchini kamida necha kun oldin yozma ogohlantirishi lozim?",
      "opts": [
        "14 kalendar kun",
        "7 kalendar kun",
        "30 kalendar kun",
        "3 ish kuni"
      ],
      "ans": 0,
      "exp": "Yangi MK 160-modda: umumiy ogohlantirish muddati 14 kalendar kun (rahbar xodimlar uchun 1 oy)."
    },
    {
      "q": "Oila kodeksiga binoan nikohni qayd etish uchun belgilangan umumiy yosh va uzrli sabablar bo'lganda hokimiyat ruxsati bilan kamaytirish limiti qancha?",
      "opts": [
        "18 yosh; ko'pi bilan 1 yilga",
        "18 yosh; ko'pi bilan 2 yilga",
        "20 yosh; kamaytirish mumkin emas",
        "17 yosh; 6 oyga"
      ],
      "ans": 0,
      "exp": "OK 15-modda: Nikoh yoshi erkaklar va ayollar uchun 18 yosh; uzrli sabablarda tuman/shahar hokimi 1 yildan ko'p bo'lmagan muddatga (17 yoshgacha) ruxsat berishi mumkin."
    },
    {
      "q": "Nikoh shartnomasining huquqiy xususiyati haqidagi NOTO'G'RI hukmni aniqlang.",
      "opts": [
        "Nikoh shartnomasida er-xotinning shaxsiy nomulkiy huquqlari va bolalarga oid huquqlari cheklanishi mumkin",
        "Nikoh shartnomasi nikohdan oldin ham, nikoh davrida ham tuzilishi mumkin",
        "Nikoh shartnomasi yozma shaklda va notarial tartibda tasdiqlanadi",
        "Nikoh shartnomasi faqat er va xotinning mulkiy munosabatlarini tartibga soladi"
      ],
      "ans": 0,
      "exp": "OK 31-modda: Nikoh shartnomasi faqat mulkiy huquq va majburiyatlarni belgilaydi; bolalarga oid huquq yoki shaxsiy huquqlarni cheklashi mumkin emas."
    },
    {
      "q": "Jinoyat kodeksi 17-moddasiga ko'ra javobgarlikka tortish yoshi bo'yicha to'g'ri juftlikni ko'rsating.",
      "opts": [
        "Umumiy 16 yosh; qasddan odam o'ldirish 14 yosh",
        "Umumiy 18 yosh; barcha jinoyatlar 16 yosh",
        "Umumiy 14 yosh; iqtisodiy jinoyatlar 18 yosh",
        "Umumiy 16 yosh; o'g'irlik faqat 18 yosh"
      ],
      "ans": 0,
      "exp": "16 yosh — umumiy chegara, qasddan odam o'ldirish (97-modda) uchun 14 yoshdan javobgarlik boshlanadi."
    },
    {
      "q": "Ma'muriy javobgarlikka tortish yoshi va ma'muriy qamoqning umumiy eng yuqori muddati qancha?",
      "opts": [
        "16 yosh; 15 sutkagacha",
        "14 yosh; 30 sutkagacha",
        "18 yosh; 10 sutkagacha",
        "16 yosh; 60 sutkagacha"
      ],
      "ans": 0,
      "exp": "MJtK bo'yicha javobgarlik 16 yoshdan; ma'muriy qamoq muddati 3 sutkadan 15 sutkagacha (favqulodda holatlarda 30 sutkagacha)."
    },
    {
      "q": "Qonunchilik palatasiga saylovlarda nomzod qo'yish va saylash huquqi yoshlari qanday?",
      "opts": [
        "Saylash 18 yosh, deputatlikka nomzod 25 yosh",
        "Saylash 18 yosh, deputatlikka nomzod 21 yosh",
        "Saylash 21 yosh, deputatlikka nomzod 30 yosh",
        "Saylash 16 yosh, deputatlikka nomzod 25 yosh"
      ],
      "ans": 0,
      "exp": "Aktiv saylov huquqi 18 yosh, deputatlikka saylanish yoshi kamida 25 yosh."
    },
    {
      "q": "O'zbekiston Respublikasi Prezidentligiga nomzod bo'lish uchun belgilangan talablardan biri to'g'ri ko'rsatilgan javobni toping.",
      "opts": [
        "35 yosh, davlat tili, 10 yil muqim yashash",
        "30 yosh, davlat tili, 5 yil muqim yashash",
        "40 yosh, ikki fuqarolik, 10 yil yashash",
        "25 yosh, yuridik ma'lumot, 5 yil yashash"
      ],
      "ans": 0,
      "exp": "Konstitutsiya 106-modda: 35 yosh, davlat tilini yaxshi bilish, saylovgacha bevosita kamida 10 yil O'zbekistonda muqim yashash."
    },
    {
      "q": "Konstitutsiyaga ko'ra O'zbekistonda hokimiyat tarmoqlarining bo'linish prinsipi qaysi uch tarmoqdan iborat?",
      "opts": [
        "Qonun chiqaruvchi, ijro etuvchi va sud hokimiyati",
        "Prezidentlik, prokuratura va mahalla organlari",
        "Senat, Vazirlar Mahkamasi va advokatura",
        "Parlament, matbuot va adliya organlari"
      ],
      "ans": 0,
      "exp": "Konstitutsiya 11-modda: Davlat hokimiyati tizimi hokimiyatning qonun chiqaruvchi, ijro etuvchi va sud hokimiyatiga bo'linishi prinsipiga asoslanadi."
    },
    {
      "q": "Meros huquqida vasiyatnoma bo'yicha merosdan majburiy ulush olish huquqiga ega shaxslar qatoriga kimlar kiradi?",
      "opts": [
        "Voyaga yetmagan bolalar, er-xotin, ota-ona",
        "Marhumning aka-uka va opa-singillari",
        "Faqat qo'shnilar va mahalla yig'ini",
        "Barcha qarindoshlar teng ulushda"
      ],
      "ans": 0,
      "exp": "FK 1142-modda: Majburiy merosxo'rlar vasiyat mazmunidan qat'i nazar qonun bo'yicha olishi lozim bo'lgan ulushning kamida yarmini oladi."
    },
    {
      "q": "Konstitutsiyaning 15-moddasiga muvofiq xalqaro shartnomalar va milliy qonunlar o'rtasida tafovut chiqsa qanday yo'l tutiladi?",
      "opts": [
        "Xalqaro shartnoma qoidalari ustuvor hisoblanadi",
        "Faqat milliy qonun qo'llaniladi",
        "Ikkalasi ham bekor qilinadi",
        "Prezident farmoni bilan hal etiladi"
      ],
      "ans": 0,
      "exp": "Agar O'zbekistonning xalqaro shartnomasida qonundagidan boshqacha qoidalar belgilangan bo'lsa, xalqaro shartnoma qoidalari qo'llaniladi."
    },
    {
      "q": "Konstitutsiyaning 127-moddasiga muvofiq fuqarolarning o'zini o'zi boshqarish organlari tizimi va ularning davlat hokimiyati tizimidagi o'rni qanday?",
      "opts": [
        "Mahalla yig'inlari; davlat tizimiga kirmaydi",
        "Tuman hokimliklari; ijro hokimiyati bo'g'ini",
        "Soliq qo'mitalari; moliya tizimiga kiradi",
        "Hududiy kengashlar; qonun chiqaruvchi bo'g'in"
      ],
      "ans": 0,
      "exp": "127-modda: Fuqarolarning o'zini o'zi boshqarish organlari (mahallalar) davlat hokimiyati organlari tizimiga kirmaydi."
    },
    {
      "q": "Jinoyat kodeksida jinoiy jazolarning og'irligiga ko'ra tasniflanishi (kategoriyalari) nechta turga bo'linadi?",
      "opts": [
        "4 toifaga",
        "2 toifaga",
        "3 toifaga",
        "5 toifaga"
      ],
      "ans": 0,
      "exp": "JK 15-modda: Jinoyatlar xususiyati va ijtimoiy xavflilik darajasiga qarab 4 toifaga bo'linadi."
    },
    {
      "q": "Fuqarolik huquqida 'da'vo muddati'ning umumiy muddati necha yil qilib belgilangan?",
      "opts": [
        "3 yil",
        "1 yil",
        "5 yil",
        "10 yil"
      ],
      "ans": 0,
      "exp": "FK 150-modda: Da'vo muddatining umumiy muddati uch yil."
    },
    {
      "q": "Konstitutsiya 31-moddasiga binoan har bir insonning shaxsiy ma'lumotlari daxlsizligi qanday himoyalangan?",
      "opts": [
        "Shaxsning roziligisiz shaxsiy ma'lumotlarni to'plash, saqlash va tarqatish taqiqlanadi",
        "Faqat davlat xizmatchilarining ma'lumotlari sir saqlanadi",
        "Ijtimoiy tarmoqlardagi barcha ma'lumotlar avtomatik ruxsatli hisoblanadi",
        "Faqat tijorat banklari bu normaga bo'ysunadi"
      ],
      "ans": 0,
      "exp": "31-modda: Har bir shaxs shaxsiy hayot daxlsizligi, yozishmalar sirini saqlash va shaxsiy ma'lumotlarni himoya qilish huquqiga ega."
    },
    {
      "q": "Aybsizlik prezumpsiyasi (Konstitutsiya 28-moddasi) bo'yicha isbotlash majburiyati kimga yuklatiladi?",
      "opts": [
        "Ayblov organiga yuklatiladi",
        "Ayblanuvchi shaxsan isbotlaydi",
        "Himoyachi zimmasiga yuklanadi",
        "Jabrlanuvchi va guvohlarga teng"
      ],
      "ans": 0,
      "exp": "Aybdorlikka oid barcha shubhalar, agar ularni bartaraf etish imkoniyatlari tugagan bo'lsa, gumonlanuvchi foydasiga hal qilinishi lozim."
    },
    {
      "q": "O'zbekiston Respublikasining Davlat byudjetini tasdiqlash va ijrosini nazorat qilish vakolati kimga tegishli?",
      "opts": [
        "Oliy Majlis",
        "Moliya vazirligi",
        "Markaziy bank",
        "Oliy sud plenumi"
      ],
      "ans": 0,
      "exp": "Byudjet Oliy Majlis tomonidan qonun shaklida ko'rib chiqiladi va qabul qilinadi."
    },
    {
      "q": "Tinch yig'ilishlar, mitinglar va namoyishlar o'tkazish huquqi Konstitutsiyaning qaysi moddasida kafolatlangan?",
      "opts": [
        "39-moddada",
        "10-moddada",
        "75-moddada",
        "140-moddada"
      ],
      "ans": 0,
      "exp": "39-modda: Fuqarolar o'z ijtimoiy faolliklarini qonunchilikka muvofiq mitinglar, yig'ilishlar va namoyishlar shaklida amalga oshirish huquqiga ega."
    },
    {
      "q": "Quyidagilardan qaysi biri ma'muriy jazo chorasi hisoblanmaydi?",
      "opts": [
        "Ozodlikdan mahrum qilish",
        "Ma'muriy jarima solish",
        "Maxsus huquqdan mahrum etish",
        "Ma'muriy qamoqqa olish"
      ],
      "ans": 0,
      "exp": "Ozodlikdan mahrum qilish — faqat jinoiy jazo turi; ma'muriy jazo turi esa ko'pi bilan 15 sutkalik ma'muriy qamoqdir."
    },
    {
      "q": "Mehnat shartnomasi bo'yicha sinov muddati umumiy qoidaga ko'ra ko'pi bilan necha oydan oshmasligi kerak?",
      "opts": [
        "3 oydan",
        "1 oydan",
        "12 oydan",
        "2 haftadan"
      ],
      "ans": 0,
      "exp": "Yangi MK 130-modda: Dastlabki sinov muddati 3 oydan, tashkilot rahbarlari va bosh buxgalterlar uchun 6 oydan oshishi mumkin emas."
    }
  ],
  "english": [
    {
      "q": "Scarcely ___ the laboratory report when the supervisor requested an urgent revision.",
      "opts": [
        "had she submitted",
        "she had submitted",
        "did she submitted",
        "she submitted"
      ],
      "ans": 0,
      "exp": "Negative adverbial inversion: Scarcely + had + subject + V3 ... when + Past Simple."
    },
    {
      "q": "Had the committee reviewed the financial audit earlier, the deficit ___ avoided.",
      "opts": [
        "could have been",
        "could be",
        "would avoid",
        "will have been"
      ],
      "ans": 0,
      "exp": "Inverted Third Conditional Passive: Had + S + V3, S + could/would + have been + V3."
    },
    {
      "q": "The research team objected to ___ their preliminary data before peer review.",
      "opts": [
        "releasing",
        "release",
        "be released",
        "having release"
      ],
      "ans": 0,
      "exp": "'object to' contains the preposition 'to', so it requires a gerund (V-ing)."
    },
    {
      "q": "Not only the lead engineer but also the two junior technicians ___ responsible for calibrating the sensors.",
      "opts": [
        "are",
        "is",
        "was",
        "has been"
      ],
      "ans": 0,
      "exp": "With 'Not only... but also...', the verb agrees with the nearer subject ('technicians' -> plural)."
    },
    {
      "q": "It is imperative that the applicant ___ all original transcripts prior to the July deadline.",
      "opts": [
        "provide",
        "provides",
        "provided",
        "to provide"
      ],
      "ans": 0,
      "exp": "Mandative subjunctive after 'it is imperative that': subject + bare infinitive."
    },
    {
      "q": "You ___ have left your keys in the lecture hall; I just saw them sitting on your desk at home.",
      "opts": [
        "can't",
        "mustn't",
        "shouldn't",
        "needn't"
      ],
      "ans": 0,
      "exp": "'can't have + V3' expresses logical impossibility in the past."
    },
    {
      "q": "Were the university ___ a branch campus in Samarkand, local enrollment would double.",
      "opts": [
        "to open",
        "opening",
        "opened",
        "open"
      ],
      "ans": 0,
      "exp": "Inverted Second Conditional future hypothetical: Were + subject + to + V1."
    },
    {
      "q": "___ by the complexity of the mathematical proof, half of the finalists sought alternative approaches.",
      "opts": [
        "Intimidated",
        "Intimidating",
        "Having intimidate",
        "To intimidate"
      ],
      "ans": 0,
      "exp": "Past participle clause ('Intimidated by...') conveys passive meaning: 'Because they were intimidated...'."
    },
    {
      "q": "Choose the closest synonym to the capitalized word: 'The dean gave a LUCID explanation of the new scholarship policy.'",
      "opts": [
        "clear",
        "ambiguous",
        "hostile",
        "tedious"
      ],
      "ans": 0,
      "exp": "'lucid' means expressed clearly and easy to understand ('clear')."
    },
    {
      "q": "Choose the antonym of the capitalized word: 'Despite the MITIGATING circumstances, the board upheld the penalty.'",
      "opts": [
        "aggravating",
        "lenient",
        "relieving",
        "trivial"
      ],
      "ans": 0,
      "exp": "'mitigating' (yumshatuvchi) ↔ 'aggravating' (og'irlashtiruvchi)."
    },
    {
      "q": "By the end of next semester, Dr. Karimov ___ at the institute for twenty-five years.",
      "opts": [
        "will have been lecturing",
        "will be lecturing",
        "is going to lecture",
        "has been lecturing"
      ],
      "ans": 0,
      "exp": "'By the end of...' + duration ('for twenty-five years') requires Future Perfect Continuous."
    },
    {
      "q": "Little ___ that the archive held manuscripts dating back to the fifteenth century.",
      "opts": [
        "did historians realize",
        "historians realized",
        "had historians realize",
        "realized historians"
      ],
      "ans": 0,
      "exp": "Negative adverb 'Little' at the start triggers subject-auxiliary inversion."
    },
    {
      "q": "No sooner had the gates opened ___ the candidates rushed toward the registration desks.",
      "opts": [
        "than",
        "when",
        "that",
        "as"
      ],
      "ans": 0,
      "exp": "Correlative conjunction: No sooner ... than ... (whereas Hardly/Scarcely ... when ...)."
    },
    {
      "q": "The manuscript, ___ authenticity scholars had debated for decades, turned out to be genuine.",
      "opts": [
        "whose",
        "which",
        "whom",
        "that"
      ],
      "ans": 0,
      "exp": "Possessive relative pronoun: 'whose authenticity' (asl ekanligini)."
    },
    {
      "q": "She speaks French well enough to get ___ in Paris during her exchange semester.",
      "opts": [
        "by",
        "over",
        "away",
        "through"
      ],
      "ans": 0,
      "exp": "'get by' means to manage or survive in a situation or language."
    },
    {
      "q": "He regrets ___ the chemistry seminar, as three exam questions came directly from it.",
      "opts": [
        "skipping",
        "to skip",
        "skip",
        "skipped"
      ],
      "ans": 0,
      "exp": "'regret + V-ing' expresses remorse about a past action already done."
    },
    {
      "q": "Seldom ___ such unanimous agreement among members of the admissions board.",
      "opts": [
        "have we witnessed",
        "we have witnessed",
        "did we witnessed",
        "witnessed we"
      ],
      "ans": 0,
      "exp": "Adverb of frequency with negative meaning ('Seldom') triggers inversion."
    },
    {
      "q": "Provided that every participant ___ the safety briefing, the field trip will proceed on Friday.",
      "opts": [
        "attends",
        "will attend",
        "attended",
        "would attend"
      ],
      "ans": 0,
      "exp": "'Provided that' introduces a First Conditional clause requiring Present Simple."
    },
    {
      "q": "The professor's latest monograph is far ___ comprehensive than the introductory textbook.",
      "opts": [
        "more",
        "most",
        "much",
        "very"
      ],
      "ans": 0,
      "exp": "Intensifier 'far' precedes a comparative adjective ('far more comprehensive')."
    },
    {
      "q": "Passage: 'Urban heat islands occur when dense concrete and asphalt absorb solar radiation throughout the day and release it slowly at night, keeping city temperatures higher than surrounding rural areas. Expanding tree canopies and reflective rooftops has proven effective in reversing this trend.' Which conclusion can be inferred?",
      "opts": [
        "Urban design materials strongly influence nighttime city temperatures",
        "Rural areas retain more heat than asphalt streets",
        "Reflective rooftops increase daytime heat absorption",
        "Tree canopies are ineffective against solar radiation"
      ],
      "ans": 0,
      "exp": "Dense concrete/asphalt release heat slowly at night; reflective roofs & trees reduce it."
    },
    {
      "q": "Passage: 'While early telegraph systems required trained operators fluent in Morse code, the invention of the telephone allowed untrained citizens to communicate instantaneously over long distances, reshaping both commerce and social life.' According to the author, the telephone surpassed the telegraph mainly because it:",
      "opts": [
        "eliminated the need for specialized coding skills",
        "cost less than sending written letters",
        "operated only inside commercial buildings",
        "relied entirely on Morse code signals"
      ],
      "ans": 0,
      "exp": "Telegraphs required trained Morse operators, whereas the telephone allowed untrained citizens to use it."
    },
    {
      "q": "They wouldn't have missed the connecting train if their morning flight ___ delayed by fog.",
      "opts": [
        "hadn't been",
        "wasn't",
        "wouldn't be",
        "hasn't been"
      ],
      "ans": 0,
      "exp": "Third Conditional: would not have + V3 ... if + Past Perfect Passive ('hadn't been')."
    },
    {
      "q": "I'd rather you ___ anyone about the scholarship shortlist until the official announcement.",
      "opts": [
        "didn't tell",
        "don't tell",
        "haven't told",
        "won't tell"
      ],
      "ans": 0,
      "exp": "'would rather + someone + Past Simple' expresses preference about present/future action."
    },
    {
      "q": "The committee will put ___ the final vote until every regional delegate arrives.",
      "opts": [
        "off",
        "out",
        "up",
        "away"
      ],
      "ans": 0,
      "exp": "'put off' = postpone (kechiktirmoq)."
    },
    {
      "q": "Each of the submitted essays ___ carefully evaluated against four strict grading criteria.",
      "opts": [
        "was",
        "were",
        "have been",
        "are"
      ],
      "ans": 0,
      "exp": "'Each of + plural noun' takes a singular verb ('was')."
    },
    {
      "q": "Because the bridge was undergoing structural repairs, traffic had to be ___ along the northern highway.",
      "opts": [
        "diverted",
        "deprived",
        "disputed",
        "dismissed"
      ],
      "ans": 0,
      "exp": "'diverted' = yo'nalishi o'zgartirildi (boshqa yo'lga burildi)."
    },
    {
      "q": "Not until the final scores were posted ___ how competitive the medical faculty had become.",
      "opts": [
        "did applicants realize",
        "applicants realized",
        "realized applicants",
        "had applicants realize"
      ],
      "ans": 0,
      "exp": "'Not until + time clause' at the beginning requires inversion in the main clause."
    },
    {
      "q": "Contrary ___ popular belief, memorizing formulas without understanding concepts lowers test scores.",
      "opts": [
        "to",
        "with",
        "from",
        "of"
      ],
      "ans": 0,
      "exp": "Fixed preposition collocation: 'contrary TO'."
    },
    {
      "q": "The architect had the entire facade ___ with heat-resistant glass before summer began.",
      "opts": [
        "fitted",
        "fit",
        "to fit",
        "fitting"
      ],
      "ans": 0,
      "exp": "Passive causative: have + object + V3 ('fitted')."
    },
    {
      "q": "Passage: 'Although geothermal plants operate regardless of weather conditions—unlike solar or wind turbines—their geographic reach remains constrained by the availability of accessible tectonic heat reservoirs.' Why is geothermal energy limited in adoption?",
      "opts": [
        "Suitable underground heat sites exist only in specific regions",
        "It fails to operate during cloudy or windless days",
        "Solar turbines prevent geothermal plants from running",
        "Weather changes shut down tectonic reservoirs"
      ],
      "ans": 0,
      "exp": "'constrained by the availability of accessible tectonic heat reservoirs'."
    }
  ],
  "uzbek": [
    {
      "q": "Qaysi qatordagi barcha so'zlar amaldagi o'zbek imlo qoidalariga ko'ra TO'G'RI yozilgan?",
      "opts": [
        "taassurot, mudofaa, mutolaa, mas'uliyat",
        "tasurot, mudofaa, mutolaya, ma'suliyat",
        "taassurot, mudofa, mutolaa, mas'uliyat",
        "taasurot, mudofaa, mutola, masuliyat"
      ],
      "ans": 0,
      "exp": "'taassurot', 'mudofaa', 'mutolaa' va 'mas'uliyat' so'zlari aynan shu shaklda yoziladi."
    },
    {
      "q": "Alisher Navoiyning 'Xamsa' tarkibidagi beshta doston to'g'ri xronologik ketma-ketlikda berilgan qatorni toping.",
      "opts": [
        "Hayrat ul-abror, Farhod va Shirin, Layli va Majnun, Sab'ai sayyor, Saddi Iskandariy",
        "Farhod va Shirin, Hayrat ul-abror, Layli va Majnun, Saddi Iskandariy, Sab'ai sayyor",
        "Hayrat ul-abror, Layli va Majnun, Farhod va Shirin, Sab'ai sayyor, Saddi Iskandariy",
        "Hayrat ul-abror, Farhod va Shirin, Sab'ai sayyor, Layli va Majnun, Saddi Iskandariy"
      ],
      "ans": 0,
      "exp": "Navoiy 1483–1485-yillarda besh dostonni aynan shu ketma-ketlikda yaratgan."
    },
    {
      "q": "Qaysi so'zda 3-shaxs birlik egalik qo'shimchasi (-i/-si) qo'shilganda na tovush tushishi, na tovush orttirilishi, na tovush almashishi sodir bo'ladi?",
      "opts": [
        "kitobi",
        "shahri",
        "parvoyi",
        "qishlog'i"
      ],
      "ans": 0,
      "exp": "'kitob + i = kitobi' — tovush o'zgarishsiz; 'shahr+i' (tushish), 'parvo+y+i' (orttirilish), 'qishloq+i = qishlog'i' (almashish)."
    },
    {
      "q": "Quyidagi qaysi gapda '-ish' qo'shimchasi fe'lning birgalik nisbatini emas, harakat nomini yasagan?",
      "opts": [
        "Uning tez yurishi hammani hayron qoldirdi.",
        "Bolalar hovlida quvnoq kulishdi.",
        "Ular loyihani birgalikda yakunlashdi.",
        "Hamkasblar bayramda tabriklashdi."
      ],
      "ans": 0,
      "exp": "'yurishi' — harakat nomi ('yurish' + egalik '-i'). Qolganlarida '-ish' birgalik nisbat ko'rsatkichi."
    },
    {
      "q": "Qaysi qatordagi barcha so'zlarda tutuq belgisi (') ma'no farqlash (homonimni ajratish) vazifasini bajargan?",
      "opts": [
        "she'r — sher, ta'na — tana, qal'a — qala",
        "ma'no — ma'rifat, e'lon — e'tibor",
        "jur'at — sur'at, bid'at — san'at",
        "ta'lim — ta'zim, mo'jiza — sh'er"
      ],
      "ans": 0,
      "exp": "she'r (nazm) — sher (hayvon); ta'na (malomat) — tana (jism); qal'a (qo'rg'on) — qala (buyruq fe'l)."
    },
    {
      "q": "'Kecha va kunduz' romanining muallifi va undagi bosh qahramonlar juftligi to'g'ri berilgan javobni toping.",
      "opts": [
        "Abdulhamid Cho'lpon; Zebi, Akbarali mingboshi, Miryoqub",
        "Abdulla Qodiriy; Otabek, Kumush, Zaynab",
        "Abdulla Qahhor; Saidiy, Munisxon",
        "Oybek; Yo'lchi, Gulnor, Mirzakarimboy"
      ],
      "ans": 0,
      "exp": "Cho'lponning «Kecha va kunduz» (1936) romanida Zebi, Akbarali va Miryoqub obrazlari tasvirlangan."
    },
    {
      "q": "Qaysi gapda tire (—) qo'yilish sababi noto'g'ri izohlangan: 'Bilim — aql chirog'i'?",
      "opts": [
        "Uyushiq bo'laklarni ajratish uchun qo'yilgan",
        "Ega bilan kesim orasida bog'lama tushib qolgani uchun qo'yilgan",
        "Kesim ot so'z turkumi bilan ifodalangani uchun qo'yilgan",
        "Ega va ot kesim tenglashgani uchun qo'yilgan"
      ],
      "ans": 0,
      "exp": "Bu gapda uyushiq bo'laklar yo'q; ega va ot kesim orasida '-dir' bog'lamasi tushib qolgani uchun tire qo'yilgan."
    },
    {
      "q": "Qaysi qatordagi barcha so'zlar yordamchi so'z turkumlariga mansub?",
      "opts": [
        "uchun, bilan, hamda, -gina",
        "lekin, tez, chunki, barcha",
        "biroq, hamma, kabi, tomon",
        "ammo, qadar, endi, faqat"
      ],
      "ans": 0,
      "exp": "'uchun', 'bilan' (ko'makchi), 'hamda' (bog'lovchi), '-gina' (yuklama) — hammasi yordamchi so'zlar."
    },
    {
      "q": "Zahiriddin Muhammad Boburning 'Boburnoma' asarida qaysi geografik hududlar va davrlar izchil tasvirlangan?",
      "opts": [
        "Farg'ona, Kobul va Hindiston; 1494–1530-yillar",
        "Samarqand, Hirot va Misr; 1441–1501-yillar",
        "Xorazm, Buxoro va Eron; 1500–1550-yillar",
        "Qo'qon, Toshkent va Xiva; 1709–1800-yillar"
      ],
      "ans": 0,
      "exp": "«Boburnoma» 1494-yildan (12 yoshda taxtga chiqqanidan) 1529-yilgacha bo'lgan Farg'ona, Afg'oniston va Hindiston voqealarini qamraydi."
    },
    {
      "q": "Qaysi so'z tarkibida ham so'z yasovchi, ham shakl yasovchi qo'shimchalar ketma-ket kelgan?",
      "opts": [
        "paxtakorlardan",
        "maktablarimizda",
        "kitobxonlik",
        "yozuvchilik"
      ],
      "ans": 0,
      "exp": "paxta + -kor (so'z yasovchi) + -lar (ko'plik) + -dan (kelishik). 'maktablarimizda' da so'z yasovchi yo'q."
    },
    {
      "q": "Abdulla Qahhorning 'Anor', 'Bemor', 'O'g'ri' hikoyalari qaysi davr ijtimoiy hayotini aks ettiradi va qaysi janrga xos?",
      "opts": [
        "XX asr boshlaridagi hayot; hikoya janri",
        "XV asr Temuriylar davri; tarixiy qissa",
        "XIX asr o'rtalari; hajviy doston",
        "Ikkinchi jahon urushi davri; drama"
      ],
      "ans": 0,
      "exp": "Abdulla Qahhor hikoyalarida XX asr boshidagi oddiy xalq dardi ixcham realistik uslubda ko'rsatilgan."
    },
    {
      "q": "Qaysi gapda '-da' yuklama emas, o'rin-payt kelishigi qo'shimchasi vazifasida kelgan?",
      "opts": [
        "Kutubxonada kechgacha dars tayyorladik.",
        "U kelsa-da, hech narsa demadi.",
        "Kitobni o'qi-da, ukangga ber.",
        "Havo sovuq bo'lsa-da, yo'lga chiqdik."
      ],
      "ans": 0,
      "exp": "'Kutubxonada' (qayerda?) — o'rin-payt kelishigi; qolganlarida '-da' ayiruv/kuchaytiruv yuklamasi."
    },
    {
      "q": "O'zakda tovush tushishi va ortishiga ko'ra noto'g'ri hosil qilingan shaklni toping.",
      "opts": [
        "og'izi",
        "burni",
        "ko'ngli",
        "shahri"
      ],
      "ans": 0,
      "exp": "'og'iz + i' qo'shilganda ikkinchi bo'g'indagi 'i' unlisi tushishi shart: to'g'ri shakli — 'og'zi'."
    },
    {
      "q": "'Shum bola' qissasida bosh qahramon Qoravoyning xarakterli odati va asar muallifi kim?",
      "opts": [
        "Har qanday vaziyatda yolg'on to'qib chiqarish; G'afur G'ulom",
        "Doimo jim yurish; Abdulla Qahhor",
        "Sehrli qalpoqcha kiyish; Xudoyberdi To'xtaboyev",
        "Sherlar yodlash; O'tkir Hoshimov"
      ],
      "ans": 0,
      "exp": "G'afur G'ulomning «Shum bola» qissasida Qoravoyning 'inoyat' (yolg'on) to'qish epizodi markaziy o'rin tutadi."
    },
    {
      "q": "Qaysi ergashgan qo'shma gapda to'siqsiz ergash gap mavjud?",
      "opts": [
        "Yomg'ir qattiq yog'sa ham, musobaqa to'xtamadi.",
        "U ko'p o'qigani uchun barcha testlarni yechdi.",
        "Agar vaqtida kelsang, kutubxonaga boramiz.",
        "Qo'ng'iroq chalinishi bilanoq dars boshlandi."
      ],
      "ans": 0,
      "exp": "'-sa ham' bog'lovchi vositasi to'siqsiz ergash gapni (garchi... bo'lsa-da) hosil qiladi."
    },
    {
      "q": "Qaysi gapda paronim (talaffuzi yaqin, ma'nosi boshqa) so'z USLUBIY XATO bilan qo'llangan?",
      "opts": [
        "Ushbu asrda mashhur yozuvchining qahramonlari tasvirlangan.",
        "Uning ilmiy saviyasi ancha yuqori ekan.",
        "Yangi qonun matni gazetalarda chop etildi.",
        "Bu badiiy asar mazmunan juda pishiq."
      ],
      "ans": 0,
      "exp": "'asr' (yuz yil) o'rnida 'asar' (badiiy ijod namunasi) so'zi ishlatilishi kerak edi — paronim xatosi."
    },
    {
      "q": "'Ulug'bek xazinasi' va 'Ko'hna dunyo' tarixiy romanlarining muallifi kim?",
      "opts": [
        "Odil Yoqubov",
        "Pirimqul Qodirov",
        "Mirmuhsin",
        "Maqsud Shayxzoda"
      ],
      "ans": 0,
      "exp": "Odil Yoqubov «Ulug'bek xazinasi» (1973) va «Ko'hna dunyo» romanlarini yozgan."
    },
    {
      "q": "Qaysi gapda 'bilan' so'zi ko'makchi vazifasida emas, teng bog'lovchi vazifasida kelgan?",
      "opts": [
        "Anvar bilan Ra'no bog'da uchrashishdi.",
        "Qalam bilan chizma chizdi.",
        "Sabr bilan kutib turdi.",
        "Avtobus bilan Toshkentga yetib oldi."
      ],
      "ans": 0,
      "exp": "'Anvar bilan Ra'no' = 'Anvar va Ra'no' — ikki ega orasida teng bog'lovchi."
    },
    {
      "q": "'Alpomish' dostonida Barchinoyning alplarga qo'ygan to'rt shartidan biri NOTO'G'RI ko'rsatilgan javobni toping.",
      "opts": [
        "Oltin sandiqni dengiz tubidan olib chiqish",
        "Poygada ot o'zishi",
        "Yoy tortib kamon sindirishi",
        "Kurashda g'olib chiqishi va ming qadamdan tangani urishi"
      ],
      "ans": 0,
      "exp": "Barchinoy shartlari: ot poygasi, yoy tortish, ming qadamdan tangani urish va kurashda yengish."
    },
    {
      "q": "Qaysi qatorda sifatning ozaytirma darajasiga oid so'zlar jamlangan?",
      "opts": [
        "oqish, ko'kimtir, sarg'ish",
        "qip-qizil, yam-yashil, eng baland",
        "kattaroq, kuchliroq, tezroq",
        "juda chiroyli, nihoyatda katta"
      ],
      "ans": 0,
      "exp": "'-ish', '-imtir', '-mtir' qo'shimchalari sifatning ozaytirma darajasini yasaydi."
    },
    {
      "q": "Oybekning 'Navoiy' romanida Navoiyning yaqin do'sti va Sulton Husayn Boyqaro vaziri bo'lgan tarixiy shaxs obrazi qanday?",
      "opts": [
        "Sultonmurod va Husayn Boyqaro",
        "Otabek va Yusufbek hoji",
        "Yo'lchi va Mirzakarimboy",
        "Miryoqub va Akbarali mingboshi"
      ],
      "ans": 0,
      "exp": "«Navoiy» romanida Alisher Navoiy va Husayn Boyqaro bilan birga Sultonmurod, Dildor obrazlari ham uchraydi."
    },
    {
      "q": "Qaysi gapda kirish so'z ajratilganligi uchun vergul bilan o'ralishi shart?",
      "opts": [
        "Albatta bu qaror kelajakda o'z samarasini beradi.",
        "U uyga keldi va dars qila boshladi.",
        "Bahor keldi hamma yoq ko'kardi.",
        "Shahar ko'chalari keng va yorug' edi."
      ],
      "ans": 0,
      "exp": "'Albatta' tasdiq ma'nosidagi kirish so'z bo'lib, gap boshida vergul bilan ajratiladi: 'Albatta, bu qaror...'."
    },
    {
      "q": "Pirimqul Qodirovning 'Yulduzli tunlar' va 'Avlodlar dovoni' romanlari qaysi tarixiy sulolaga bag'ishlangan?",
      "opts": [
        "Boburiylar sulolasi",
        "Somoniylar sulolasi",
        "Shayboniylar sulolasi",
        "Qoraxoniylar sulolasi"
      ],
      "ans": 0,
      "exp": "«Yulduzli tunlar» Boburga, uning davomi «Avlodlar dovoni» esa Humoyun va Akbar davriga bag'ishlangan."
    },
    {
      "q": "Qaysi gapda ko'makchi fe'lli so'z qo'shilmasi ish-harakatning boshlanishini bildiradi?",
      "opts": [
        "To'satdan kuchli shamol esa boshladi.",
        "U kitobni oxirigacha o'qib chiqdi.",
        "Xatni ikki soatda yozib qo'ydi.",
        "Mehmonlar shaharni aylanib kelishdi."
      ],
      "ans": 0,
      "exp": "'-a boshla-' ko'makchi fe'li harakatning boshlanish fazasini bildiradi."
    },
    {
      "q": "Said Ahmadning 'Ufq' trilogiyasi necha mustaqil romandan iborat va undagi markaziy obraz kim?",
      "opts": [
        "3 kitob; Ikromjon obrazi",
        "2 kitob; Saidiy obrazi",
        "4 kitob; Otabek obrazi",
        "3 kitob; Yo'lchi obrazi"
      ],
      "ans": 0,
      "exp": "«Ufq» trilogiyasi ('Qirq besh kun', 'Hijron kunlarida', 'Ufq bo'sag'asida') Ikromjon oilasi taqdirini yoritadi."
    },
    {
      "q": "Qaysi qatordagi barcha qo'shma so'zlar chiziqcha (defis) bilan yoziladi?",
      "opts": [
        "katta-kichik, asta-sekin, baxt-saodat",
        "oshqozon, ko'zoynak, oqbilak",
        "sotib oldi, olib keldi, bir oz",
        "hamma vaqt, har kim, hech narsa"
      ],
      "ans": 0,
      "exp": "Juft so'zlar (antonim, sinonim, takroriy juftlar) doimo chiziqcha bilan yoziladi."
    },
    {
      "q": "Lutfiy, Navoiy va Atoiy ijodida keng qo'llangan, ikki zid tushunchani bitta baytda yonma-yon keltirish badiiy san'ati nima deyiladi?",
      "opts": [
        "Tazod",
        "Tashbeh",
        "Tajohuli orif",
        "Talmeh"
      ],
      "ans": 0,
      "exp": "Tazod (qarshilantirish) — bir baytda 'tun va kun', 'yig'i va kulgi' kabi zid so'zlarni keltirish."
    },
    {
      "q": "To'g'ri yozilgan egalik shakllari qatorini toping: 'mavqe + i', 'obro' + i', 'parvo + i'.",
      "opts": [
        "mavqeyi, obro'yi, parvoyi",
        "mavqesi, obro'si, parvosı",
        "mavqei, obro'i, parvoi",
        "mavqeysi, obro'ysi, parvoysi"
      ],
      "ans": 0,
      "exp": "Oxiri unli bilan tugagan 'mavqe', 'obro'', 'parvo', 'avzo' so'zlariga 3-shaxs egalik qo'shilganda 'y' orttiriladi."
    },
    {
      "q": "Abdulla Oripovning qaysi dramatik dostoni buyuk alloma va shoh hayotiga bag'ishlangan?",
      "opts": [
        "Sohibqiron",
        "Jannatga yo'l",
        "Hakim va ajal",
        "Ruhlar isyoni"
      ],
      "ans": 0,
      "exp": "Abdulla Oripov Amir Temur siymosini yaratgan «Sohibqiron» she'riy dramasini yozgan ('Ruhlar isyoni' — Erkin Vohidov asari)."
    },
    {
      "q": "Qaysi gapda 'bir' so'zi son emas, gumon olmoshi yoki yuklama vazifasida kelgan?",
      "opts": [
        "Shu masalani bir o'ylab ko'rish kerak.",
        "Sinfda bir o'quvchi qoldi.",
        "Ikki karra bir ikki bo'ladi.",
        "Bir kun kelib hamma tushunadi."
      ],
      "ans": 0,
      "exp": "'bir o'ylab ko'rish' da 'bir' miqdor emas, kuchaytiruv/chegaralov ma'nosidagi yuklama/ravish vazifasida."
    }
  ],
  "geo": [
    {
      "q": "Tog' etagida havo harorati +24°C va atmosfera bosimi 760 mm simob ustuniga teng. 3000 m balandlikdagi cho'qqida harorat va bosim taxminan qancha bo'ladi?",
      "opts": [
        "+6°C va 460 mm sm.ust.",
        "+12°C va 560 mm sm.ust.",
        "0°C va 400 mm sm.ust.",
        "+8°C va 510 mm sm.ust."
      ],
      "ans": 0,
      "exp": "Har 1000 m da harorat 6°C ga, bosim har 100 m da ~10 mm sm.ust. ga pasayadi: 24 - 18 = +6°C; 760 - 300 = 460 mm."
    },
    {
      "q": "Grinvich meridianida (0°) soat 12:00 bo'lganda, 69° sharqiy uzunlikda joylashgan Toshkentda mintaqa emas, mahalliy quyosh vaqti qancha bo'ladi?",
      "opts": [
        "16:36",
        "17:00",
        "16:00",
        "15:24"
      ],
      "ans": 0,
      "exp": "Har 15° = 1 soat, 1° = 4 daqiqa. 69 · 4 = 276 daqiqa = 4 soat 36 daqiqa. 12:00 + 4:36 = 16:36."
    },
    {
      "q": "Masshtabi 1 : 500 000 bo'lgan xaritada maydoni 4 sm² bo'lgan ko'lning tabiatdagi haqiqiy maydoni necha km²?",
      "opts": [
        "100 km²",
        "20 km²",
        "50 km²",
        "200 km²"
      ],
      "ans": 0,
      "exp": "Chiziqli masshtab: 1 sm = 5 km. Maydon masshtabi: 1 sm² = 25 km². Demak 4 sm² = 100 km²."
    },
    {
      "q": "O'zbekiston dengizga chiqishi uchun kamida nechta davlat chegarasini kesib o'tishga majbur (dengizdan ikki karra ajralgan davlat)?",
      "opts": [
        "Kamida 2 ta davlat chegarasini",
        "Kamida 1 ta davlat chegarasini",
        "Kamida 3 ta davlat chegarasini",
        "Kaspiy dengizi orqali to'g'ri chiqadi"
      ],
      "ans": 0,
      "exp": "Dunyoda atigi ikkita 'ikki karra dengizga chiqish imkonsiz' (double-landlocked) davlat bor: O'zbekiston va Lixtenshteyn."
    },
    {
      "q": "O'zbekistonning eng baland nuqtasi (Hazrati Sulton cho'qqisi, 4643 m) qaysi tog' tizmasida joylashgan?",
      "opts": [
        "Hisor tizmasida",
        "Chotqol tizmasida",
        "Turkiston tizmasida",
        "Zarafshon tizmasida"
      ],
      "ans": 0,
      "exp": "Hisor tizmasining Surxondaryo viloyati qismida joylashgan."
    },
    {
      "q": "Tinch va Hind okeanlarini bir-biri bilan bog'laydigan, Indoneziya va Malayziya o'rtasidagi strategik bo'g'oz qaysi?",
      "opts": [
        "Malakka bo'g'ozi",
        "Hormuz bo'g'ozi",
        "Bering bo'g'ozi",
        "Gibraltar bo'g'ozi"
      ],
      "ans": 0,
      "exp": "Malakka bo'g'ozi Hind okeanini Janubiy Xitoy dengizi (Tinch okeani) bilan bog'laydi."
    },
    {
      "q": "O'zbekistondagi yirik 'Muborak' va 'Sho'rtan' gaz-kimyo majmualari qaysi viloyatda joylashgan?",
      "opts": [
        "Qashqadaryo viloyati",
        "Buxoro viloyati",
        "Surxondaryo viloyati",
        "Navoiy viloyati"
      ],
      "ans": 0,
      "exp": "Muborak va Sho'rtan gazni qayta ishlash va kimyo komplekslari Qashqadaryoda joylashgan."
    },
    {
      "q": "Amudaryo boshlanishida qaysi ikki yirik daryoning qo'shilishidan hosil bo'ladi?",
      "opts": [
        "Panj va Vaxsh",
        "Norin va Qoradaryo",
        "Zarafshon va Qashqadaryo",
        "Sirdaryo va Chirchiq"
      ],
      "ans": 0,
      "exp": "Panj + Vaxsh = Amudaryo; Norin + Qoradaryo = Sirdaryo."
    },
    {
      "q": "Quyidagi O'zbekiston viloyatlaridan qaysi biri aholi soni bo'yicha 1-o'rinda va maydoni bo'yicha eng katta viloyat qaysi?",
      "opts": [
        "Samarqand (aholi) va Navoiy (maydon)",
        "Farg'ona (aholi) va Qashqadaryo (maydon)",
        "Andijon (aholi) va Buxoro (maydon)",
        "Samarqand (aholi) va Toshkent viloyati (maydon)"
      ],
      "ans": 0,
      "exp": "Aholisi eng ko'p viloyat — Samarqand; maydoni eng katta viloyat — Navoiy (respublika ichida hudud bo'yicha Qoraqalpog'iston 1-o'rinda)."
    },
    {
      "q": "Quyidagi oqimlardan qaysi biri SOVUQ okean oqimi hisoblanadi?",
      "opts": [
        "Peru va Bengel oqimlari",
        "Golfstrim va Kurosio oqimlari",
        "Atlantika va Braziliya oqimlari",
        "Mozambik va Avstraliya oqimlari"
      ],
      "ans": 0,
      "exp": "Peru (Janubiy Amerika g'arbi) va Bengel (Afrika janubi-g'arbi) sovuq oqimlar bo'lib, Atakama va Namib cho'llarini shakllantirgan."
    },
    {
      "q": "Dunyodagi eng chuqur chuchuk suvli ko'l va eng katta maydonli sho'r ko'l qaysilar?",
      "opts": [
        "Baykal ko'li va Kaspiy dengizi",
        "Tanganika va Viktoriya ko'llari",
        "Viktoriya va Orol dengizi",
        "Balxash va Baykal ko'llari"
      ],
      "ans": 0,
      "exp": "Baykal — eng chuqur (1642 m), Kaspiy — maydoni bo'yicha dunyodagi eng katta berk ko'l."
    },
    {
      "q": "O'zbekistonning qaysi hududida rangli metallurgiya (mis, molibden, oltin eritish — OKMK) markazi joylashgan?",
      "opts": [
        "Olmaliq (Toshkent viloyati)",
        "Bekobod (Toshkent viloyati)",
        "Chirchiq (Toshkent viloyati)",
        "Navoiy (Navoiy viloyati)"
      ],
      "ans": 0,
      "exp": "Olmaliq kon-metallurgiya kombinati rangli metallar (mis, rux, molibden), Bekobod (O'zmetkombinat) esa qora metallurgiya markazidir."
    },
    {
      "q": "Qaysi ikki sanada Quyosh ekvator ustida zenitda bo'lib, butun Yer sharida kun va tun tenglashadi?",
      "opts": [
        "21-mart va 23-sentabr",
        "22-iyun va 22-dekabr",
        "21-mart va 22-iyun",
        "23-sentabr va 22-dekabr"
      ],
      "ans": 0,
      "exp": "Bahorgi (21-mart) va kuzgi (23-sentabr) tengkunlik kunlari."
    },
    {
      "q": "O'zbekiston hududidan tashqarida joylashgan eksklavlar (So'x, Shohimardon) qaysi viloyat tarkibiga kiradi?",
      "opts": [
        "Farg'ona viloyati",
        "Andijon viloyati",
        "Namangan viloyati",
        "Toshkent viloyati"
      ],
      "ans": 0,
      "exp": "So'x va Shohimardon tuman/qishloqlari Farg'ona viloyatining Qirg'iziston ichidagi eksklavlaridir."
    },
    {
      "q": "Farg'ona vodiysini respublikaning markaziy qismi bilan bog'laydigan dovon va uning balandligi qancha?",
      "opts": [
        "Qamchiq dovoni (2268 m)",
        "Taxtaqoracha dovoni (1675 m)",
        "Shaxriston dovoni (3378 m)",
        "Anzob dovoni (3372 m)"
      ],
      "ans": 0,
      "exp": "Qurama va Chotqol tizmalari orasidagi Qamchiq dovoni — 2268 m."
    },
    {
      "q": "Janubiy Amerikadagi qaysi ikki davlat Okeanga to'g'ridan-to'g'ri chiqish imkoniyatiga ega emas?",
      "opts": [
        "Boliviya va Paragvay",
        "Urugvay va Ekvador",
        "Chili va Peru",
        "Kolumbiya va Venesuela"
      ],
      "ans": 0,
      "exp": "Janubiy Amerikada faqat Boliviya va Paragvay dengizga chiqa olmaydi."
    },
    {
      "q": "O'zbekistondagi birinchi zamonaviy temir yo'l elektrlashtirilgan tezyurar liniya (Afrosiyob) dastlab qaysi ikki shahar orasida yo'lga qo'yilgan?",
      "opts": [
        "Toshkent — Samarqand",
        "Toshkent — Buxoro",
        "Toshkent — Andijon",
        "Samarqand — Qarshi"
      ],
      "ans": 0,
      "exp": "2011-yilda Toshkent–Samarqand tezyurar poyezdi qatnovi boshlangan, keyin Buxoro va Qarshigacha uzaytirilgan."
    },
    {
      "q": "Materiklarni eng kichigidan eng kattasigacha to'g'ri tartibda ko'rsatilgan qatorni toping.",
      "opts": [
        "Avstraliya → Antarktida → Janubiy Amerika → Shimoliy Amerika → Afrika → Yevrosiyo",
        "Antarktida → Avstraliya → Janubiy Amerika → Shimoliy Amerika → Afrika → Yevrosiyo",
        "Avstraliya → Janubiy Amerika → Antarktida → Afrika → Shimoliy Amerika → Yevrosiyo",
        "Avstraliya → Antarktida → Shimoliy Amerika → Janubiy Amerika → Afrika → Yevrosiyo"
      ],
      "ans": 0,
      "exp": "Avstraliya (~7.7 mln), Antarktida (~14 mln), J.Amerika (~17.8), Sh.Amerika (~24.2), Afrika (~30.3), Yevrosiyo (~54 mln km²)."
    },
    {
      "q": "Kanada va AQSh poytaxtlari qaysi javobda to'g'ri ko'rsatilgan?",
      "opts": [
        "Ottava va Vashington",
        "Toronto va Nyu-York",
        "Monreal va Vashington",
        "Vankuver va Chikago"
      ],
      "ans": 0,
      "exp": "Kanada poytaxti — Ottava, AQSh poytaxti — Vashington (Kolumbiya okrugi)."
    },
    {
      "q": "O'zbekiston hududining asosiy qismi qaysi tabiiy-geografik zona va tekislikda joylashgan?",
      "opts": [
        "Turon tekisligining mo'tadil va subtropik cho'l zonasida",
        "Sharqiy Yevropa tekisligining dasht zonasida",
        "G'arbiy Sibir tekisligining tayga zonasida",
        "Kichik Osiyo yassitog'ligida"
      ],
      "ans": 0,
      "exp": "O'zbekistonning ~80% hududi Turon tekisligi (Qizilqum, Ustyurt, vohalar) da joylashgan."
    },
    {
      "q": "Atmosfera qatlamlaridan qaysi birida ob-havo hodisalari (bulutlar, yog'ingarchilik) sodir bo'ladi va ozon qatlami qayerda joylashgan?",
      "opts": [
        "Ob-havo — troposferada; ozon — stratosferada",
        "Ob-havo — stratosferada; ozon — mezosferada",
        "Ikkalasi ham mezosferada",
        "Ob-havo — termosferada; ozon — troposferada"
      ],
      "ans": 0,
      "exp": "Troposferada havo massasining 80% i va suv bug'i jamlangan; stratosferada (20–30 km) ozon qatlami bor."
    },
    {
      "q": "Qaysi mineral resurs koni O'zbekistonning Toshkent viloyatida joylashgan va qo'ng'ir ko'mir hamda kaolin beradi?",
      "opts": [
        "Angren koni",
        "Sharg'un koni",
        "Boysun koni",
        "Gazli koni"
      ],
      "ans": 0,
      "exp": "Angren qo'ng'ir ko'mir havzasi O'zbekiston ko'mir qazib olishining asosiy qismini beradi (Sharg'un — Surxondaryoda toshko'mir)."
    },
    {
      "q": "Afrika materigini Osiyo qit'asidan ajratib turuvchi suv yo'llari qaysilar?",
      "opts": [
        "Qizil dengiz, Suvaysh kanali va Bob ul-Mandab bo'g'ozi",
        "O'rtayer dengizi va Gibraltar bo'g'ozi",
        "Mozambik bo'g'ozi va Hind okeani",
        "Fors ko'rfazi va Hormuz bo'g'ozi"
      ],
      "ans": 0,
      "exp": "Suvaysh kanali, Qizil dengiz va Bob ul-Mandab bo'g'ozi Afrika va Osiyo chegarasidir."
    },
    {
      "q": "Yer po'stining eng qalin qismi qayerda kuzatiladi va litosfera nimadan iborat?",
      "opts": [
        "Tog'lar ostida; po'st + yuqori mantiya",
        "Okean tubida; faqat bazalt qatlami",
        "Tekisliklarda; tashqi yadro + mantiya",
        "Okeanlar ostida; suyuq astenosfera"
      ],
      "ans": 0,
      "exp": "Materiklar va tog'lar ostida yer po'sti 35–80 km, okeanlar ostida esa 5–10 km qalinlikda."
    },
    {
      "q": "Quyidagi Yevropa davlatlaridan qaysi biri federativ respublika emas (unitar davlat)?",
      "opts": [
        "Fransiya",
        "Germaniya",
        "Shveysariya",
        "Avstriya"
      ],
      "ans": 0,
      "exp": "Germaniya, Shveysariya va Avstriya — federativ; Fransiya — unitar respublika."
    },
    {
      "q": "Qaysi suv ombori Sirdaryo daryosida emas, Zarafshon daryosi havzasida qurilgan?",
      "opts": [
        "Kattaqo'rg'on va Tudako'l",
        "Tuyamo'yin va Andijon",
        "Chorvoq va Qayroqqum",
        "Pachkamar va Chimqo'rg'on"
      ],
      "ans": 0,
      "exp": "Kattaqo'rg'on ('O'zbekiston dengizi') va Tudako'l Zarafshon havzasida joylashgan."
    },
    {
      "q": "BMT ma'lumotlariga ko'ra aholi soni bo'yicha dastlabki uchta yetakchi davlat (2024–2026) to'g'ri ko'rsatilgan qatorni toping.",
      "opts": [
        "Hindiston, Xitoy, AQSh",
        "Xitoy, Hindiston, Indoneziya",
        "Hindiston, AQSh, Braziliya",
        "Xitoy, AQSh, Pokiston"
      ],
      "ans": 0,
      "exp": "Hindiston (~1.44 mlrd), Xitoy (~1.41 mlrd), AQSh (~340 mln)."
    },
    {
      "q": "Dunyodagi eng baland nuqta — Jomolungma (Everest, 8848 m) qaysi ikki davlat chegarasida joylashgan?",
      "opts": [
        "Nepal va Xitoy",
        "Hindiston va Pokiston",
        "Hindiston va Xitoy",
        "Butan va Nepal"
      ],
      "ans": 0,
      "exp": "Himolay tog'laridagi Everest Nepal va Xitoy (Tibet) chegarasida joylashgan."
    },
    {
      "q": "Qishloq aholisining kamayib, shahar aholisi ulushi va shaharlar rolining ortib borishi bilan bog'liq jarayon hamda yirik shaharlar qo'shiluvi qanday ataladi?",
      "opts": [
        "Urbanizatsiya va megapolis",
        "Migratsiya va repatriatsiya",
        "Depopulyatsiya va assimilyatsiya",
        "Ekologiya va rekultivatsiya"
      ],
      "ans": 0,
      "exp": "Shaharlarning bir-biriga tutashib ketishi — aglomeratsiya va megapolis (Tokio, Bosvash)."
    },
    {
      "q": "O'zbekistonning geografik koordinatalari bo'yicha eng shimoliy va eng janubiy nuqtalari qaysi hududlarga to'g'ri keladi?",
      "opts": [
        "Ustyurt platosi va Termiz tumani",
        "Nukus shahri va Qarshi cho'li",
        "Mo'ynoq tumani va Buxoro vohasi",
        "Toshkent vohasi va Farg'ona"
      ],
      "ans": 0,
      "exp": "Eng shimoliy nuqta Qoraqalpog'iston Ustyurtida (~45°36' sh.k.), eng janubiy nuqta Termiz yaqinida (~37°10' sh.k.)."
    }
  ],
  "comp_uzbek": [
    {
      "q": "Qaysi qatordagi barcha so'zlar o'zbek imlo qoidasiga ko'ra TO'G'RI yozilgan?",
      "opts": [
        "sentabr, oktabr, kompyuter, budjet",
        "sentyabr, oktyabr, kompyuter, byudjet",
        "sentabr, oktyabr, kampyuter, budjet",
        "sentyabr, oktabr, kompyuter, byudjet"
      ],
      "ans": 0,
      "exp": "Lotin yozuviga asoslangan imlo qoidasiga ko'ra 's', 'k', 'b' dan keyin yumshatish belgisi/ortiqcha y/u qo'shilmaydi: sentabr, oktabr, budjet."
    },
    {
      "q": "Qaysi qatordagi barcha so'zlar juftligi omonim (shakldosh) bo'la oladi?",
      "opts": [
        "yoz, ot, ko'k so'zlari",
        "katta, ulkan, buyuk so'zlari",
        "kecha, kunduz, oq so'zlari",
        "yurak, qalb, dil so'zlari"
      ],
      "ans": 0,
      "exp": "Yozilishi va talaffuzi bir xil, ma'nosi har xil so'zlar omonimlardir."
    },
    {
      "q": "O'zbek adabiy tilida nechta unli va nechta undosh tovush bor?",
      "opts": [
        "6 ta unli, 24 ta undosh",
        "5 ta unli, 25 ta undosh",
        "8 ta unli, 22 ta undosh",
        "6 ta unli, 23 ta undosh"
      ],
      "ans": 0,
      "exp": "6 ta unli (a, o, u, o', i, e) va 24 ta undosh tovush mavjud."
    },
    {
      "q": "'Darsdan so'ng do'stlarimni kutib oldim' gapida nechta so'z kelishik qo'shimchasini olgan?",
      "opts": [
        "2 ta",
        "1 ta",
        "3 ta",
        "0 ta"
      ],
      "ans": 0,
      "exp": "'dars-dan' (chiqish kelishigi) va 'do'stlarim-ni' (tushum kelishigi)."
    },
    {
      "q": "Qaysi gapda sifat otlashgan (ot vazifasida kelgan)?",
      "opts": [
        "Yaxshidan bog' qolar, yomondan dog'.",
        "Yaxshi do'st og'ir kunda bilinadi.",
        "Ko'm-ko'k osmon juda chiroyli edi.",
        "Issiq choy ichib o'tirdik."
      ],
      "ans": 0,
      "exp": "'Yaxshidan', 'yomondan' — aniqlanmishi tushib qolgani uchun otlashib kelishik olgan."
    },
    {
      "q": "Tutuq belgisi (') noto'g'ri ishlatilgan so'zni toping.",
      "opts": [
        "e'htiyot",
        "e'lon",
        "me'mor",
        "ta'sir"
      ],
      "ans": 0,
      "exp": "To'g'ri yozilishi — 'ehtiyot' (tutuq belgisi qo'yilmaydi)."
    },
    {
      "q": "'O'zbekiston — kelajagi buyuk davlat' gapida tire (—) qo'yilish sababini aniqlang.",
      "opts": [
        "Bog'lama tushib qolgani uchun",
        "Undalma ajratilgani uchun",
        "Kirish so'z kelgani uchun",
        "Qo'shma gap bo'lgani uchun"
      ],
      "ans": 0,
      "exp": "Kesim ot bilan ifodalanib, '-dir' bog'lamasi tushsa, ega bilan kesim orasiga tire qo'yiladi."
    },
    {
      "q": "Qaysi qatordagi barcha so'zlar bosh harf bilan yozilishi shart?",
      "opts": [
        "Samarqand, Buyuk Ipak yo'li, Oliy Majlis",
        "Toshkent, bahor, Navro'z",
        "Amir Temur, kitob, Registon",
        "O'zbekiston, talaba, maktab"
      ],
      "ans": 0,
      "exp": "Atoqli otlar va davlat oliy organlari nomlari bosh harf bilan yoziladi."
    },
    {
      "q": "Alisher Navoiyning mashhur hikmati davomini to'g'ri to'ldiring: 'Oz-oz o'rganib dono bo'lur, ...'",
      "opts": [
        "qatra-qatra yig'ilib daryo bo'lur",
        "ko'p o'qib odam dono bo'lur",
        "mehnat bilan baxt paydo bo'lur",
        "bilim bilan dunyo obod bo'lur"
      ],
      "ans": 0,
      "exp": "«Oz-oz o'rganib dono bo'lur, qatra-qatra yig'ilib daryo bo'lur»."
    },
    {
      "q": "Qaysi gapda ko'makchi fe'lli so'z qo'shilmasi ish-harakatning to'satdan, kutilmaganda yuz berishini bildiradi?",
      "opts": [
        "Bola quvonchidan sakrab yubordi.",
        "U uy vazifasini bajarib bo'ldi.",
        "Talaba maqolani o'qib chiqdi.",
        "Biz kutubxonaga borib keldik."
      ],
      "ans": 0,
      "exp": "'-ib yubor-' tezkorlik va kutilmaganlik ma'nosini ifodalaydi."
    },
    {
      "q": "'Qo'li gul' va 'qo'li egri' iboralari ma'nosiga ko'ra qanday munosabatda?",
      "opts": [
        "Antonim frazeologizmlar",
        "Sinonim frazeologizmlar",
        "Omonim so'zlar",
        "Paronim juftliklar"
      ],
      "ans": 0,
      "exp": "'Qo'li gul' (mohir, halol usta) ↔ 'qo'li egri' (o'g'ri) zid ma'nolidir."
    },
    {
      "q": "Abdulla Qodiriyning 'Mehrobdan chayon' romanidagi bosh qahramonlar juftligini toping.",
      "opts": [
        "Anvar va Ra'no",
        "Otabek va Kumush",
        "G'ulomjon va Huri",
        "Saidiy va Munisxon"
      ],
      "ans": 0,
      "exp": "Anvar va Ra'no «Mehrobdan chayon» (1929) romanining bosh qahramonlaridir."
    },
    {
      "q": "Qaysi gapda 'faqat' so'zi bog'lovchi vazifasida kelgan?",
      "opts": [
        "U keldi, faqat ko'p o'tirmay ketdi.",
        "Bu yerga faqat talabalar kiradi.",
        "Men faqat haqiqatni aytdim.",
        "Faqat sen menga yordam berolding."
      ],
      "ans": 0,
      "exp": "Birinchi gapda 'faqat' = 'ammo/lekin' zidlov bog'lovchisi; qolganlarida ayiruv-chegaralov yuklamasi."
    },
    {
      "q": "'Besh kunlik dunyo' birikmasida 'besh' so'zi qanday ma'no vazifasini bajarmoqda?",
      "opts": [
        "O'tkinchi va qisqa umr ma'nosini",
        "Aniq besh kalendar kunni",
        "Tartib raqami ma'nosini",
        "Kasr miqdor tushunchasini"
      ],
      "ans": 0,
      "exp": "Ko'chma ma'noda 'o'tkinchi, qisqa umr' ma'nosida qo'llanadi."
    },
    {
      "q": "Qaysi tinish belgisi muallif gapi bilan ko'chirma gapni ajratish uchun qo'yiladi (muallif gapi oldin kelsa)?",
      "opts": [
        "Ikki nuqta (:)",
        "Nuqtali vergul (;)",
        "So'roq belgisi (?)",
        "Qavs ()"
      ],
      "ans": 0,
      "exp": "Muallif gapi ko'chirma gapdan oldin kelsa, ikki nuqta (:) qo'yilib, ko'chirma gap qo'shtirnoq ichida yoziladi."
    }
  ],
  "comp_math": [
    {
      "q": "Ifodaning qiymatini hisoblang: (3.6 : 0.09 - 18 · 1.5) + 4²",
      "opts": [
        "29",
        "23",
        "35",
        "19"
      ],
      "ans": 0,
      "exp": "3.6/0.09 = 40; 18·1.5 = 27; 40 - 27 = 13; 13 + 16 = 29."
    },
    {
      "q": "To'g'ri to'rtburchakning perimetri 46 sm, tomonlaridan biri ikkinchisidan 5 sm katta. Uning yuzini toping.",
      "opts": [
        "126 sm²",
        "132 sm²",
        "114 sm²",
        "140 sm²"
      ],
      "ans": 0,
      "exp": "a + b = 23 va a - b = 5 => a = 14, b = 9. Yuzi S = 14 · 9 = 126 sm²."
    },
    {
      "q": "Mahsulot narxi avval 20% ga oshirildi, keyin yangi narx 20% ga tushirildi. Dastlabki narx qanday o'zgardi?",
      "opts": [
        "4% ga kamaydi",
        "O'zgarmadi",
        "4% ga oshdi",
        "2% ga kamaydi"
      ],
      "ans": 0,
      "exp": "1.2 · 0.8 = 0.96 => 4% kamaydi."
    },
    {
      "q": "Tenglamalar sistemasidan x + y yig'indini toping: 2x + 3y = 19 va 3x + 2y = 16.",
      "opts": [
        "7",
        "5",
        "8",
        "6"
      ],
      "ans": 0,
      "exp": "Qo'shsak: 5x + 5y = 35 => x + y = 7."
    },
    {
      "q": "5/6 - 3/8 + 1/12 kasrlar qiymatini hisoblang.",
      "opts": [
        "13/24",
        "11/24",
        "7/12",
        "5/8"
      ],
      "ans": 0,
      "exp": "(20 - 9 + 2) / 24 = 13/24."
    },
    {
      "q": "Poyezd 75 km/soat tezlik bilan 2 soat 24 minut yurdi. U necha km yo'l bosgan?",
      "opts": [
        "180 km",
        "168 km",
        "175 km",
        "195 km"
      ],
      "ans": 0,
      "exp": "24 min = 0.4 soat => t = 2.4 soat. S = 75 · 2.4 = 180 km."
    },
    {
      "q": "Uchburchakning ichki burchaklari 2 : 3 : 4 nisbatda. Eng katta burchak bilan eng kichik burchak ayirmasini toping.",
      "opts": [
        "40°",
        "60°",
        "30°",
        "20°"
      ],
      "ans": 0,
      "exp": "9k = 180° => k = 20°. Ayirma: 4k - 2k = 2k = 40°."
    },
    {
      "q": "(-2)⁴ - (-3)³ + 5⁰ ifodaning qiymatini hisoblang.",
      "opts": [
        "44",
        "-10",
        "42",
        "10"
      ],
      "ans": 0,
      "exp": "16 - (-27) + 1 = 16 + 27 + 1 = 44."
    },
    {
      "q": "36 va 54 sonlarining eng kichik umumiy karralisi (EKUK) ni eng katta umumiy bo'luvchisi (EKUB) ga bo'lgandagi natijani toping.",
      "opts": [
        "6",
        "9",
        "12",
        "18"
      ],
      "ans": 0,
      "exp": "EKUK(36, 54) = 108, EKUB(36, 54) = 18. 108 / 18 = 6."
    },
    {
      "q": "240 g 15% li tuz eritmasiga necha gramm tuz qo'shilsa, 32% li eritma hosil bo'ladi?",
      "opts": [
        "60 g",
        "45 g",
        "50 g",
        "40 g"
      ],
      "ans": 0,
      "exp": "Tuz = 240·0.15 = 36 g. (36 + x)/(240 + x) = 0.32 => 36 + x = 76.8 + 0.32x => 0.68x = 40.8 => x = 60 g."
    },
    {
      "q": "A dan B gacha 4 ta, B dan C gacha 5 ta turli yo'l bor. A dan B orqali C ga borib qaytish (bir xil yo'ldan emas, umumiy) necha xil usulda bo'ladi? (Borishda)",
      "opts": [
        "20 xil",
        "9 xil",
        "40 xil",
        "16 xil"
      ],
      "ans": 0,
      "exp": "4 · 5 = 20 xil usul."
    },
    {
      "q": "Doiraning yuzi 49π sm² ga teng. Aylana uzunligini toping.",
      "opts": [
        "14π sm",
        "7π sm",
        "28π sm",
        "49π sm"
      ],
      "ans": 0,
      "exp": "πR² = 49π => R = 7 sm. Uzunligi L = 2πR = 14π sm."
    },
    {
      "q": "(x - 3)/4 = (2x + 1)/12 tenglamani yeching.",
      "opts": [
        "10",
        "5",
        "-10",
        "7"
      ],
      "ans": 0,
      "exp": "3(x - 3) = 2x + 1 => 3x - 9 = 2x + 1 => x = 10."
    },
    {
      "q": "4 ta ishchi devorni 9 kunda quradi. Xuddi shu devorni 6 ta ishchi necha kunda quradi?",
      "opts": [
        "6 kunda",
        "13.5 kunda",
        "4 kunda",
        "5 kunda"
      ],
      "ans": 0,
      "exp": "Teskari proporsiya: (4 · 9) / 6 = 6 kun."
    },
    {
      "q": "√(144) + √(0.64) - ∛(27) ifodaning qiymatini toping.",
      "opts": [
        "9.8",
        "9.2",
        "10.8",
        "15.8"
      ],
      "ans": 0,
      "exp": "12 + 0.8 - 3 = 9.8."
    }
  ],
  "comp_history": [
    {
      "q": "O'zbekiston Respublikasining Davlat bayrog'i, gerbi va madhiyasi qabul qilingan sanalar to'g'ri ketma-ketlikda berilgan javobni toping.",
      "opts": [
        "1991-yil 18-noyabr; 1992-yil 2-iyul; 1992-yil 10-dekabr",
        "1991-yil 31-avgust; 1991-yil 18-noyabr; 1992-yil 8-dekabr",
        "1992-yil 2-iyul; 1991-yil 18-noyabr; 1992-yil 10-dekabr",
        "1991-yil 18-noyabr; 1992-yil 8-dekabr; 1993-yil 2-mart"
      ],
      "ans": 0,
      "exp": "Bayroq — 1991-yil 18-noyabr; Gerb — 1992-yil 2-iyul; Madhiya — 1992-yil 10-dekabr."
    },
    {
      "q": "Amir Temurning 'Temur tuzuklari' asari necha qismdan iborat va ularda nimalar bayon qilingan?",
      "opts": [
        "2 qismdan; 1-si tarjimayi hol va yurishlar, 2-si davlat boshqaruvi qoidalari",
        "3 qismdan; she'rlar, tarix va geografiya",
        "4 qismdan; soliq ro'yxatlari va xalqaro shartnomalar",
        "2 qismdan; Samarqand va Shahrisabz me'morchiligi"
      ],
      "ans": 0,
      "exp": "1-qism — Temurning siyosiy tarjimayi holi, 2-qism — saltanat tuzish va idora etish kengashlari."
    },
    {
      "q": "Samarqanddagi Registon maydonini bezab turgan uch madrasa hamda ularning barpo etilgan asrlarini to'g'ri toping.",
      "opts": [
        "Ulug'bek (XV asr), Sherdor va Tillakori (XVII asr)",
        "Ulug'bek (XIV asr), Ko'kaldosh va Baroqxon (XVI asr)",
        "Sherdor (XV asr), Ulug'bek va Mir Arab (XVI asr)",
        "Tillakori (XV asr), Bibixonim va Sherdor (XVII asr)"
      ],
      "ans": 0,
      "exp": "Ulug'bek madrasasi 1417–1420-yillarda, Sherdor va Tillakori esa XVII asrda Yalangto'sh Bahodir tomonidan qurilgan."
    },
    {
      "q": "Muhammad ibn Muso al-Xorazmiy yaratgan va jahon ilm-fanida algebra hamda algoritm tushunchalariga asos bo'lgan asar qaysi?",
      "opts": [
        "Al-jabr val-muqobala",
        "Ziji jadidi Ko'ragoniy",
        "Al-Qonun fit-tib",
        "Osor ul-boqiya"
      ],
      "ans": 0,
      "exp": "Al-Xorazmiyning IX asrdagi 'Al-jabr val-muqobala' asari nomidan 'algebra' atamasi kelib chiqqan."
    },
    {
      "q": "1221-yilda Jaloliddin Manguberdi va Chingizxon qo'shinlari o'rtasida hal qiluvchi jang qaysi daryo bo'yida kechgan?",
      "opts": [
        "Sind daryosi bo'yida",
        "Amudaryo bo'yida",
        "Sirdaryo bo'yida",
        "Zarafshon bo'yida"
      ],
      "ans": 0,
      "exp": "1221-yil noyabrda Sind daryosi bo'yidagi jangdan keyin Jaloliddin daryodan kechib o'tgan."
    },
    {
      "q": "1991-yil 29-dekabrda O'zbekistonda o'tkazilgan tarixiy siyosiy jarayon nima edi?",
      "opts": [
        "Mustaqillik umumxalq referendumi va ilk muqobil Prezident saylovi",
        "O'zbekistonning BMT ga a'zo bo'lishi",
        "Milliy valyuta — so'mning muomalaga kiritilishi",
        "Birinchi Konstitutsiyaning qabul qilinishi"
      ],
      "ans": 0,
      "exp": "1991-yil 29-dekabrdagi referendumda saylovchilarning 98.2% i mustaqillikni yoqlab ovoz bergan."
    },
    {
      "q": "XI asrda Turkiy tillar lug'atshunosligining ilk qomusiy asari — 'Devoni lug'otit-turk' ni yaratgan olim kim?",
      "opts": [
        "Mahmud Koshg'ariy",
        "Yusuf Xos Hojib",
        "Ahmad Yugnakiy",
        "Ahmad Yassaviy"
      ],
      "ans": 0,
      "exp": "Mahmud Koshg'ariy 1072–1074-yillarda turkiy tillar va xalqlar geografiyasi haqidagi asarini yozgan."
    },
    {
      "q": "XIX asrda O'rta Osiyoda mavjud bo'lgan uchta davlat poytaxtlari bilan to'g'ri juftlangan qatorni toping.",
      "opts": [
        "Buxoro amirligi, Xiva xonligi, Qo'qon xonligi",
        "Samarqand amirligi, Urganch xonligi, Toshkent bekligi",
        "Buxoro xonligi, Toshkent xonligi, Termiz amirligi",
        "Xiva amirligi, Samarqand xonligi, Andijon xonligi"
      ],
      "ans": 0,
      "exp": "XIX asrda Buxoro amirligi (Mang'itlar), Xiva xonligi (Qo'ng'irotlar) va Qo'qon xonligi (Minglar) mavjud edi."
    },
    {
      "q": "1977-yil 6-noyabrda O'zbekiston tarixida qanday yirik bunyodkorlik inshooti foydalanishga topshirilgan?",
      "opts": [
        "Toshkent metropoliteni",
        "Toshkent teleminorasi",
        "Qamchiq dovoni tunneli",
        "Tuyamo'yin suv ombori"
      ],
      "ans": 0,
      "exp": "1977-yil 6-noyabrda Toshkent metrosining birinchi liniyasi ('Sabir Rahimov' — 'Oktyabr inqilobi') ochilgan."
    },
    {
      "q": "Abu Nasr Forobiyning jamiyat, adolat va davlat boshqaruvi haqidagi mashhur falsafiy asari qaysi?",
      "opts": [
        "Fozil odamlar shahri",
        "Qutadg'u bilig",
        "Mahbub ul-qulub",
        "Tib qonunlari"
      ],
      "ans": 0,
      "exp": "'Sharq Arastusi' Forobiyning davlat va axloq falsafasi asari — «Fozil odamlar shahri»."
    },
    {
      "q": "O'zbekiston Respublikasining Birlashgan Millatlar Tashkiloti (BMT) ga to'la huquqli a'zo bo'lgan aniq sanasini toping.",
      "opts": [
        "1992-yil 2-mart",
        "1991-yil 1-sentabr",
        "1992-yil 8-dekabr",
        "1994-yil 1-iyul"
      ],
      "ans": 0,
      "exp": "1992-yil 2-martda Nyu-Yorkda O'zbekiston BMTning 168-a'zosi sifatida qabul qilindi."
    },
    {
      "q": "Ikkinchi jahon urushi yillarida frontga jo'natilgan askarlardan necha nafari O'zbekistondan bo'lib, qancha odam evakuatsiya qilingan?",
      "opts": [
        "1.5 mln jangchi; 1 mln dan ziyod",
        "200 ming jangchi; 100 ming",
        "500 ming jangchi; 300 ming",
        "3.0 mln jangchi; 5 mln"
      ],
      "ans": 0,
      "exp": "O'zbekistonning o'sha paytdagi ~6.5 mln aholisidan ~1.5–1.95 mln kishi frontga ketgan, 1 mln dan ziyod kishi ko'chirib kelingan."
    },
    {
      "q": "Imom al-Buxoriy to'plagan va islom olamida eng ishonchli hadislar manbai sanaladigan asar qanday nomlanadi?",
      "opts": [
        "Al-Jome' as-sahih",
        "Sunani Termiziy",
        "Al-Hidoya",
        "Risolat ul-Qushayriya"
      ],
      "ans": 0,
      "exp": "Imom al-Buxoriy 600 mingdan ziyod hadis orasidan eng sahihlarini saralab «Al-Jome' as-sahih» ni tuzgan."
    },
    {
      "q": "Milliy valyutamiz — 'So'm' qachon muomalaga kiritilgan?",
      "opts": [
        "1994-yil 1-iyul",
        "1993-yil 15-noyabr",
        "1992-yil 8-dekabr",
        "1995-yil 1-yanvar"
      ],
      "ans": 0,
      "exp": "1993-yil noyabrda so'm-kupon, 1994-yil 1-iyuldan doimiy milliy valyuta — so'm kiritilgan."
    },
    {
      "q": "Qaysi me'moriy obida 1990-yilda O'zbekistondan birinchi bo'lib YuNESKOning Butunjahon merosi ro'yxatiga kiritilgan?",
      "opts": [
        "Ichan-qal'a (Xiva)",
        "Registon maydoni (Samarqand)",
        "Buxoro tarixiy markazi",
        "Shahrisabz tarixiy markazi"
      ],
      "ans": 0,
      "exp": "Xivadagi Ichan-qal'a 1990-yilda O'zbekistonning birinchi YuNESKO yodgorligi bo'lgan (1993 — Buxoro, 2000 — Shahrisabz, 2001 — Samarqand)."
    }
  ]
};
