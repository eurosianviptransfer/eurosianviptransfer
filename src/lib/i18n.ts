import { getLocaleMessages } from "./cms/read";

export const locales = ["tr", "en", "de", "ru", "ar", "zh", "ja", "nl", "ro", "uk", "sv", "no", "da", "es", "it", "pt", "fr", "ko", "th", "az", "el", "ka", "pl", "hy", "sr", "mk", "bs", "sq", "hi", "ur", "bn", "fa", "he", "bg", "cs", "hu", "sk", "hr"] as const;
export type Locale = (typeof locales)[number];
export const seoLocales = ["tr", "en", "de", "ru"] as const;

export const localeLabels: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  ru: "Русский",
  ar: "العربية",
  zh: "简体中文",
  ja: "日本語",
  nl: "Nederlands",
  ro: "Română",
  uk: "Українська",
  sv: "Svenska",
  no: "Norsk",
  da: "Dansk",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  fr: "Français",
  ko: "한국어",
  th: "ไทย",
  az: "Azərbaycan dili",
  el: "Ελληνικά",
  ka: "ქართული",
  pl: "Polski",
  hy: "Հայերեն",
  sr: "Српски",
  mk: "Македонски",
  bs: "Bosanski",
  sq: "Shqip",
  hi: "हिन्दी",
  ur: "اردو",
  bn: "বাংলা",
  fa: "فارسی",
  he: "עברית",
  bg: "Български",
  cs: "Čeština",
  hu: "Magyar",
  sk: "Slovenčina",
  hr: "Hrvatski",
};

export const localeFlags: Record<Locale, string> = {
  tr: "🇹🇷", en: "🇬🇧", de: "🇩🇪", ru: "🇷🇺", ar: "🇸🇦", zh: "🇨🇳", ja: "🇯🇵", nl: "🇳🇱", ro: "🇷🇴", uk: "🇺🇦", sv: "🇸🇪", no: "🇳🇴", da: "🇩🇰", es: "🇪🇸", it: "🇮🇹", pt: "🇵🇹", fr: "🇫🇷", ko: "🇰🇷", th: "🇹🇭", az: "🇦🇿", el: "🇬🇷", ka: "🇬🇪", pl: "🇵🇱", hy: "🇦🇲", sr: "🇷🇸", mk: "🇲🇰", bs: "🇧🇦", sq: "🇦🇱", hi: "🇮🇳", ur: "🇵🇰", bn: "🇧🇩", fa: "🇮🇷", he: "🇮🇱", bg: "🇧🇬", cs: "🇨🇿", hu: "🇭🇺", sk: "🇸🇰", hr: "🇭🇷",
};

export const rtlLocales: Locale[] = ["ar", "ur", "fa", "he"];

const fallbackMessages = {
  tr: {
    navBook: "Rezervasyon yap",
    navTrack: "Rezervasyon takip",
    navTeam: "Ekip girişi",
    eyebrow: "Antalya Havalimanı · Executive VIP transfer",
    title: "Antalya’ya ziyaretiniz\nprofesyonel bir karşılama ile başlar.",
    lead: "Havalimanından seçkin otellere ve villa bölgelerine, premium araçlar ve kurumsal transfer kalitesiyle ulaşın.",
    primary: "Transfer planla",
    secondary: "Rezervasyonunu takip et",
    note: "Kesin fiyat garantisi · rezervasyon öncesi sürpriz ücret yok",
    cardEyebrow: "Hızlı ve şeffaf rezervasyon",
    cardTitle: "Transferinizi hangi adrese planlayalım?",
    from: "Kalkış",
    fromValue: "Antalya Havalimanı (AYT)",
    to: "Varış",
    toPlaceholder: "Otel, villa veya şirket adresi",
    date: "Transfer tarihi",
    guests: "Yolcu",
    guestsValue: "1–6 kişi",
    quote: "Teklifi gör ve devam et",
    cardFoot: "Rezervasyonu onaylamadan önce toplam fiyatı ve hizmet detaylarını görün.",
    trustTitle: "Kurumsal hizmetle buluşan konforlu bir varış.",
    trustLead: "Uçuş takibi, profesyonel karşılama ve seçkin şoförlerle transferiniz sorunsuz ilerler.",
    features: [
      ["01", "Executive hizmet", "Premium araçlar ve deneyimli şoförlerle konforlu bir havaalanı transferi."],
      ["02", "Uçuş koordinasyonu", "Uçuş bilgilerinize göre planlama yapılır; varışınız tam zamanında yönetilir."],
      ["03", "Discret karşılama", "Adınızla karşılanır, bagaj desteğiyle hızlıca aracınıza yerleşirsiniz."],
    ],
    stat1: "24/7", stat1Label: "operasyon takibi", stat2: "15+", stat2Label: "dil desteği", stat3: "4.9/5", stat3Label: "misafir memnuniyeti",
    footer: "Antalya’dan Akdeniz’e seçkin VIP transfer çözümleri.",
    footerCta: "Yolculuğunuzu güvenle planlayın →",
  },
  en: {
    navBook: "Plan your transfer", navTrack: "Track your booking", navTeam: "Team login", eyebrow: "Antalya Airport · Executive VIP transfer",
    title: "Arrive in Antalya\nwith executive-level comfort.", lead: "Corporate VIP transfer with private airport meet & greet, luggage handling and premium vehicles.", primary: "Plan your transfer", secondary: "Track your booking", note: "Receive a firm quote in minutes · no hidden fees before checkout",
    cardEyebrow: "Fast, transparent booking", cardTitle: "Where should we deliver your transfer?", from: "Pickup", fromValue: "Antalya Airport (AYT)", to: "Destination", toPlaceholder: "Enter hotel, villa or corporate address", date: "Transfer date", guests: "Passengers", guestsValue: "1–6 people", quote: "View quote and continue", cardFoot: "A full total appears before you confirm, with no hidden fees.",
    trustTitle: "Premium service for every executive arrival.", trustLead: "Flight coordination, direct meet & greet and professional hospitality ensure seamless ground handling.", features: [["01", "Executive service", "Professional drivers and premium vehicles deliver seamless door-to-door transfer."], ["02", "Flight coordination", "Provide your flight details and our team adapts your arrival in real time."], ["03", "Discreet welcome", "Your driver meets you by name and escorts you to your vehicle with luggage support."]], stat1: "24/7", stat1Label: "operations support", stat2: "15+", stat2Label: "language coverage", stat3: "4.9/5", stat3Label: "guest satisfaction", footer: "Executive VIP transfer from Antalya Airport across the Mediterranean.", footerCta: "Plan your journey with confidence →",
  },
  de: {
    navBook: "Transfer planen", navTrack: "Buchung verfolgen", navTeam: "Team-Login", eyebrow: "Flughafen Antalya · Executive VIP Transfer",
    title: "Kommen Sie in Antalya\nmit executive Komfort an.", lead: "Corporate VIP-Transfer mit privatem Meet & Greet, Gepäckservice und Premium-Fahrzeugen.", primary: "Transfer planen", secondary: "Buchung verfolgen", note: "Fester Kostenvoranschlag in Minuten · keine versteckten Gebühren vor der Buchung",
    cardEyebrow: "Schnelle und transparente Buchung", cardTitle: "Wohin soll Ihr Transfer gehen?", from: "Abholung", fromValue: "Flughafen Antalya (AYT)", to: "Ziel", toPlaceholder: "Geben Sie Hotel, Villa oder Firmenadresse ein", date: "Transferdatum", guests: "Passagiere", guestsValue: "1–6 Personen", quote: "Angebot anzeigen und fortfahren", cardFoot: "Der Gesamtpreis wird vor der Bestätigung angezeigt – ohne versteckte Gebühren.",
    trustTitle: "Premium-Service für jede anspruchsvolle Ankunft.", trustLead: "Flugkoordination, persönliches Meet & Greet und professionelle Betreuung sorgen für einen reibungslosen Transfer.", features: [["01", "Executive Service", "Erfahrene Fahrer und Premiumfahrzeuge für einen nahtlosen Tür-zu-Tür-Transfer."], ["02", "Flugkoordination", "Teilen Sie Ihre Flugdaten und unser Team passt Ihre Ankunft in Echtzeit an."], ["03", "Diskrete Begrüßung", "Ihr Fahrer empfängt Sie namentlich und begleitet Sie mit Gepäckservice zum Fahrzeug."]], stat1: "24/7", stat1Label: "Operationssupport", stat2: "15+", stat2Label: "Sprachabdeckung", stat3: "4,9/5", stat3Label: "Gästezufriedenheit", footer: "Executive VIP-Transfer vom Antalya Flughafen in die gesamte Mittelmeerregion.", footerCta: "Planen Sie Ihre Reise mit Vertrauen →",
  },
  ru: {
    navBook: "Забронировать трансфер", navTrack: "Отследить бронь", navTeam: "Вход для команды", eyebrow: "Аэропорт Анталья · VIP-трансфер 24/7",
    title: "Пусть ваше путешествие\nначнётся спокойно.", lead: "Безопасный, пунктуальный и персональный трансфер из аэропорта Антальи в ваш отель.", primary: "Спланировать трансфер", secondary: "Отследить бронь", note: "Узнайте точную цену за несколько минут · Предоплата не нужна",
    cardEyebrow: "Быстрое бронирование", cardTitle: "Куда вы направляетесь из аэропорта?", from: "Откуда", fromValue: "Аэропорт Анталья (AYT)", to: "Куда", toPlaceholder: "Выберите отель или район", date: "Дата трансфера", guests: "Пассажиры", guestsValue: "1–6 человек", quote: "Узнать цену и продолжить", cardFoot: "Полная стоимость будет видна до бронирования.",
    trustTitle: "Не просто трансфер, а продуманный приезд.", trustLead: "Спокойный и простой сервис с учётом вашего рейса, багажа и времени.", features: [["01", "Понятная цена", "Полная стоимость до бронирования, без неожиданных доплат."], ["02", "Контроль рейса", "Сообщите данные рейса — команда проследит за прибытием."], ["03", "Личная встреча", "Вас встретят по имени и с комфортом довезут прямо до отеля."]], stat1: "24/7", stat1Label: "поддержка операций", stat2: "13 языков", stat2Label: "общение с гостями", stat3: "4,9/5", stat3Label: "довольных гостей", footer: "Спокойные и надёжные поездки из Антальи по всему Средиземноморью.", footerCta: "Спланировать следующую поездку →",
  },
  ar: {
    navBook: "احجز رحلة", navTrack: "تتبع الحجز", navTeam: "دخول الفريق", eyebrow: "مطار أنطاليا · نقل VIP على مدار الساعة",
    title: "لتبدأ رحلتك\nبراحة واهتمام.", lead: "نقل آمن ودقيق وشخصي من مطار أنطاليا إلى فندقك.", primary: "خطط لرحلتك", secondary: "تتبع حجزك", note: "احصل على سعر واضح خلال دقائق · لا حاجة للدفع مسبقاً",
    cardEyebrow: "حجز سريع", cardTitle: "إلى أين تتجه من المطار؟", from: "نقطة الانطلاق", fromValue: "مطار أنطاليا (AYT)", to: "الوجهة", toPlaceholder: "اختر الفندق أو المنطقة", date: "تاريخ النقل", guests: "المسافرون", guestsValue: "1–6 أشخاص", quote: "اعرض السعر وتابع", cardFoot: "ستظهر التكلفة الإجمالية قبل الحجز.",
    trustTitle: "ليست مجرد رحلة، بل وصول مخطط بعناية.", trustLead: "تجربة هادئة وبسيطة تراعي رحلتك وأمتعتك ووقتك.", features: [["01", "سعر واضح", "اعرف التكلفة الإجمالية قبل الحجز، دون رسوم مفاجئة."], ["02", "متابعة الرحلة", "شارك تفاصيل رحلتك وسيتابع فريقنا موعد وصولك."], ["03", "استقبال شخصي", "سيستقبلك مضيفك باسمك وينقلك مباشرة إلى الفندق براحة."]], stat1: "24/7", stat1Label: "دعم العمليات", stat2: "13 لغة", stat2Label: "تواصل مع الضيوف", stat3: "4.9/5", stat3Label: "رضا الضيوف", footer: "تنقل هادئ وموثوق من أنطاليا إلى كل وجهات البحر المتوسط.", footerCta: "خطط لرحلتك القادمة ←",
  },
  zh: {
    navBook: "预订接送", navTrack: "查询订单", navTeam: "团队登录", eyebrow: "安塔利亚机场 · 24/7 VIP 接送",
    title: "让您的旅程\n从容开始。", lead: "从安塔利亚机场安全、准时且舒适地抵达您的酒店。", primary: "规划接送", secondary: "查询订单", note: "几分钟内获取清晰报价 · 无需预付款",
    cardEyebrow: "快速预订", cardTitle: "您将从机场前往哪里？", from: "出发地", fromValue: "安塔利亚机场 (AYT)", to: "目的地", toPlaceholder: "选择酒店或地区", date: "接送日期", guests: "乘客", guestsValue: "1–6 人", quote: "查看价格并继续", cardFoot: "预订前即可查看完整费用。",
    trustTitle: "不只是接送，更是周全的抵达体验。", trustLead: "围绕您的航班、行李和时间安排，打造简单而安心的旅程。", features: [["01", "价格透明", "预订前查看完整费用，没有意外附加费。"], ["02", "航班跟踪", "提供航班信息，我们的团队会关注您的抵达时间。"], ["03", "专人迎接", "专人以您的名字迎接，并舒适地直接送您到酒店。"]], stat1: "24/7", stat1Label: "运营支持", stat2: "13 种语言", stat2Label: "宾客沟通", stat3: "4.9/5", stat3Label: "宾客满意度", footer: "从安塔利亚前往地中海各地，享受安心可靠的出行。", footerCta: "规划您的下一段旅程 →",
  },
  ja: {
    navBook: "送迎を予約", navTrack: "予約を確認", navTeam: "スタッフログイン", eyebrow: "アンタルヤ空港 · 24時間対応のVIP送迎",
    title: "旅の始まりを\n心地よく。", lead: "アンタルヤ空港からホテルまで、安全で時間に正確な専用送迎をご提供します。", primary: "送迎を計画する", secondary: "予約を確認する", note: "数分で明確な料金を確認 · 事前決済不要",
    cardEyebrow: "かんたん予約", cardTitle: "空港からどちらへ向かいますか？", from: "出発地", fromValue: "アンタルヤ空港 (AYT)", to: "目的地", toPlaceholder: "ホテルまたはエリアを選択", date: "送迎日", guests: "乗車人数", guestsValue: "1～6名", quote: "料金を確認して進む", cardFoot: "予約前に合計料金をご確認いただけます。",
    trustTitle: "送迎だけではない、心配のない到着体験。", trustLead: "フライト、荷物、時間に合わせた、落ち着いたシンプルなサービスです。", features: [["01", "明確な料金", "追加料金の心配なく、予約前に合計料金を確認できます。"], ["02", "フライト追跡", "フライト情報を共有いただければ、到着時刻を確認します。"], ["03", "個別のお出迎え", "お名前でお迎えし、快適な車でホテルまで直接お送りします。"]], stat1: "24時間", stat1Label: "運行サポート", stat2: "13言語", stat2Label: "ゲスト対応", stat3: "4.9/5", stat3Label: "ゲスト満足度", footer: "アンタルヤから地中海の各地へ、安心で快適な移動を。", footerCta: "次の旅を計画する →",
  },
  nl: {
    navBook: "Transfer boeken", navTrack: "Boeking volgen", navTeam: "Teamlogin", eyebrow: "Antalya Airport · 24/7 VIP-transfer",
    title: "Laat uw reis\nmooi beginnen.", lead: "Een veilige, punctuele en persoonlijke transfer van Antalya Airport naar uw hotel.", primary: "Plan uw transfer", secondary: "Volg uw boeking", note: "Binnen enkele minuten een duidelijke prijs · Geen vooruitbetaling nodig",
    cardEyebrow: "Snel boeken", cardTitle: "Waar gaat u vanaf de luchthaven naartoe?", from: "Ophaalpunt", fromValue: "Antalya Airport (AYT)", to: "Bestemming", toPlaceholder: "Kies een hotel of gebied", date: "Transferdatum", guests: "Passagiers", guestsValue: "1–6 personen", quote: "Prijs bekijken en doorgaan", cardFoot: "U ziet het volledige totaalbedrag vóór de boeking.",
    trustTitle: "Meer dan een transfer: een goed geplande aankomst.", trustLead: "Een rustige, eenvoudige ervaring afgestemd op uw vlucht, bagage en tijd.", features: [["01", "Duidelijke prijzen", "Bekijk het volledige bedrag vóór de boeking, zonder verrassingen."], ["02", "Vluchtbewaking", "Deel uw vluchtgegevens; ons team volgt uw aankomst."], ["03", "Persoonlijke ontvangst", "Uw gastheer verwelkomt u bij naam en brengt u comfortabel naar het hotel."]], stat1: "24/7", stat1Label: "operationele ondersteuning", stat2: "13 talen", stat2Label: "communicatie met gasten", stat3: "4,9/5", stat3Label: "gasttevredenheid", footer: "Rustig en betrouwbaar reizen van Antalya naar alle bestemmingen aan de Middellandse Zee.", footerCta: "Plan uw volgende reis →",
  },
  ro: {
    navBook: "Rezervă transferul", navTrack: "Urmărește rezervarea", navTeam: "Autentificare echipă", eyebrow: "Aeroportul Antalya · transfer VIP 24/7",
    title: "Lasă călătoria ta\nsă înceapă frumos.", lead: "Un transfer sigur, punctual și personal de la Aeroportul Antalya la hotelul dumneavoastră.", primary: "Planifică transferul", secondary: "Urmărește rezervarea", note: "Primește un preț clar în câteva minute · Fără plată în avans",
    cardEyebrow: "Rezervare rapidă", cardTitle: "Unde mergeți de la aeroport?", from: "Preluare", fromValue: "Aeroportul Antalya (AYT)", to: "Destinație", toPlaceholder: "Alegeți hotelul sau zona", date: "Data transferului", guests: "Pasageri", guestsValue: "1–6 persoane", quote: "Vezi prețul și continuă", cardFoot: "Veți vedea costul total înainte de rezervare.",
    trustTitle: "Mai mult decât un transfer: o sosire bine planificată.", trustLead: "O experiență calmă și simplă, adaptată zborului, bagajelor și timpului dumneavoastră.", features: [["01", "Preț transparent", "Vedeți costul total înainte de rezervare, fără taxe surpriză."], ["02", "Monitorizarea zborului", "Trimiteți detaliile zborului, iar echipa noastră va urmări sosirea."], ["03", "Întâmpinare personală", "Veți fi întâmpinat pe nume și condus confortabil direct la hotel."]], stat1: "24/7", stat1Label: "suport operațional", stat2: "13 limbi", stat2Label: "comunicare cu oaspeții", stat3: "4,9/5", stat3Label: "satisfacția oaspeților", footer: "Călătorii calme și de încredere din Antalya către întreaga coastă mediteraneană.", footerCta: "Planifică următoarea călătorie →",
  },
  uk: {
    navBook: "Забронювати трансфер", navTrack: "Відстежити бронювання", navTeam: "Вхід для команди", eyebrow: "Аеропорт Анталії · VIP-трансфер 24/7",
    title: "Нехай ваша подорож\nпочнеться легко.", lead: "Безпечний, пунктуальний і персональний трансфер з аеропорту Анталії до вашого готелю.", primary: "Спланувати трансфер", secondary: "Відстежити бронювання", note: "Отримайте точну ціну за кілька хвилин · Передоплата не потрібна",
    cardEyebrow: "Швидке бронювання", cardTitle: "Куди ви прямуєте з аеропорту?", from: "Місце посадки", fromValue: "Аеропорт Анталії (AYT)", to: "Пункт призначення", toPlaceholder: "Оберіть готель або район", date: "Дата трансферу", guests: "Пасажири", guestsValue: "1–6 осіб", quote: "Переглянути ціну й продовжити", cardFoot: "Повна вартість буде доступна до бронювання.",
    trustTitle: "Це не просто трансфер, а продуманий приїзд.", trustLead: "Спокійний і простий сервіс з урахуванням вашого рейсу, багажу та часу.", features: [["01", "Прозора ціна", "Повна вартість до бронювання, без несподіваних доплат."], ["02", "Відстеження рейсу", "Надайте дані рейсу — наша команда відстежить ваше прибуття."], ["03", "Особиста зустріч", "Вас зустрінуть на ім’я та комфортно доставлять прямо до готелю."]], stat1: "24/7", stat1Label: "операційна підтримка", stat2: "13 мов", stat2Label: "спілкування з гостями", stat3: "4,9/5", stat3Label: "задоволеність гостей", footer: "Спокійні та надійні поїздки з Анталії до всіх куточків Середземномор’я.", footerCta: "Спланувати наступну подорож →",
  },
  sv: {
    navBook: "Boka transfer", navTrack: "Följ bokning", navTeam: "Teaminloggning", eyebrow: "Antalyas flygplats · VIP-transfer dygnet runt",
    title: "Låt resan\nbörja bekvämt.", lead: "En trygg, punktlig och personlig transfer från Antalyas flygplats till ditt hotell.", primary: "Planera transfer", secondary: "Följ din bokning", note: "Få ett tydligt pris på några minuter · Ingen förskottsbetalning krävs",
    cardEyebrow: "Snabb bokning", cardTitle: "Vart ska du åka från flygplatsen?", from: "Upphämtning", fromValue: "Antalyas flygplats (AYT)", to: "Destination", toPlaceholder: "Välj hotell eller område", date: "Transferdatum", guests: "Passagerare", guestsValue: "1–6 personer", quote: "Se pris och fortsätt", cardFoot: "Du ser hela totalsumman innan du bokar.",
    trustTitle: "Mer än en transfer: en välplanerad ankomst.", trustLead: "En lugn och enkel upplevelse anpassad efter ditt flyg, bagage och din tid.", features: [["01", "Tydliga priser", "Se hela priset innan bokning, utan oväntade avgifter."], ["02", "Flygbevakning", "Dela dina flyguppgifter så följer vårt team din ankomst."], ["03", "Personligt välkomnande", "Möt din värd vid namn och åk bekvämt direkt till hotellet."]], stat1: "24/7", stat1Label: "operativ support", stat2: "13 språk", stat2Label: "gästkommunikation", stat3: "4,9/5", stat3Label: "gästnöjdhet", footer: "Lugna och pålitliga resor från Antalya till hela Medelhavet.", footerCta: "Planera nästa resa →",
  },
  no: {
    navBook: "Bestill transfer", navTrack: "Følg bestilling", navTeam: "Teaminnlogging", eyebrow: "Antalya lufthavn · VIP-transfer døgnet rundt",
    title: "La reisen din\nbegynne behagelig.", lead: "En trygg, punktlig og personlig transfer fra Antalya lufthavn til hotellet ditt.", primary: "Planlegg transfer", secondary: "Følg bestillingen", note: "Få en tydelig pris på få minutter · Ingen forskuddsbetaling",
    cardEyebrow: "Rask bestilling", cardTitle: "Hvor skal du fra flyplassen?", from: "Henting", fromValue: "Antalya lufthavn (AYT)", to: "Destinasjon", toPlaceholder: "Velg hotell eller område", date: "Transferdato", guests: "Passasjerer", guestsValue: "1–6 personer", quote: "Se pris og fortsett", cardFoot: "Du ser totalprisen før du bestiller.",
    trustTitle: "Mer enn en transfer: en godt planlagt ankomst.", trustLead: "En rolig og enkel opplevelse tilpasset flyreisen, bagasjen og tiden din.", features: [["01", "Tydelige priser", "Se totalprisen før bestilling, uten overraskende gebyrer."], ["02", "Flyovervåking", "Del flyinformasjonen din, så følger teamet vårt ankomsten."], ["03", "Personlig mottakelse", "Verten møter deg på navn og kjører deg komfortabelt direkte til hotellet."]], stat1: "24/7", stat1Label: "operativ støtte", stat2: "13 språk", stat2Label: "gjestekommunikasjon", stat3: "4,9/5", stat3Label: "gjestetilfredshet", footer: "Rolige og pålitelige reiser fra Antalya til hele Middelhavet.", footerCta: "Planlegg neste reise →",
  },
  da: {
    navBook: "Book transfer", navTrack: "Følg booking", navTeam: "Teamlogin", eyebrow: "Antalya Lufthavn · VIP-transfer døgnet rundt",
    title: "Lad rejsen\nbegynde behageligt.", lead: "En sikker, punktlig og personlig transfer fra Antalya Lufthavn til dit hotel.", primary: "Planlæg transfer", secondary: "Følg din booking", note: "Få en klar pris på få minutter · Ingen forudbetaling nødvendig",
    cardEyebrow: "Hurtig booking", cardTitle: "Hvor skal du hen fra lufthavnen?", from: "Afhentning", fromValue: "Antalya Lufthavn (AYT)", to: "Destination", toPlaceholder: "Vælg hotel eller område", date: "Transferdato", guests: "Passagerer", guestsValue: "1–6 personer", quote: "Se pris og fortsæt", cardFoot: "Du kan se den samlede pris før booking.",
    trustTitle: "Mere end en transfer: en velplanlagt ankomst.", trustLead: "En rolig og enkel oplevelse tilpasset din flyrejse, bagage og tid.", features: [["01", "Tydelige priser", "Se den samlede pris før booking uden overraskende gebyrer."], ["02", "Flyovervågning", "Del dine flyoplysninger, så følger vores team din ankomst."], ["03", "Personlig velkomst", "Bliv mødt ved navn og kørt komfortabelt direkte til hotellet."]], stat1: "24/7", stat1Label: "operationssupport", stat2: "13 sprog", stat2Label: "gæstekontakt", stat3: "4,9/5", stat3Label: "gæstetilfredshed", footer: "Rolige og pålidelige rejser fra Antalya til hele Middelhavet.", footerCta: "Planlæg din næste rejse →",
  },
  es: {
    navBook: "Planificar traslado", navTrack: "Seguir reserva", navTeam: "Acceso del equipo", eyebrow: "Aeropuerto de Antalya · Executive VIP Transfer",
    title: "Llegue a Antalya\ncon confort ejecutivo.", lead: "Traslado VIP empresarial con recepción privada, gestión de equipaje y vehículos premium.", primary: "Planificar traslado", secondary: "Seguir mi reserva", note: "Presupuesto firme en minutos · sin cargos ocultos antes de confirmar",
    cardEyebrow: "Reserva rápida y transparente", cardTitle: "¿A qué dirección debe llegar su traslado?", from: "Recogida", fromValue: "Aeropuerto de Antalya (AYT)", to: "Destino", toPlaceholder: "Escriba hotel, villa o dirección corporativa", date: "Fecha del traslado", guests: "Pasajeros", guestsValue: "1–6 personas", quote: "Ver presupuesto y continuar", cardFoot: "El total completo se muestra antes de confirmar, sin cargos ocultos.",
    trustTitle: "Servicio premium para cada llegada ejecutiva.", trustLead: "Coordinación de vuelo, recepción dedicada y hospitalidad profesional para un traslado sin interrupciones.", features: [["01", "Servicio ejecutivo", "Conductores profesionales y vehículos premium para un traslado de puerta a puerta impecable."], ["02", "Coordinación de vuelo", "Comparta sus datos de vuelo y nuestro equipo ajustará su llegada en tiempo real."], ["03", "Recepción discreta", "Su conductor lo recibe por su nombre y le acompaña con soporte de equipaje."]], stat1: "24/7", stat1Label: "soporte operativo", stat2: "15+", stat2Label: "cobertura lingüística", stat3: "4,9/5", stat3Label: "satisfacción", footer: "Traslado VIP ejecutivo desde el aeropuerto de Antalya por todo el Mediterráneo.", footerCta: "Planee su viaje con confianza →",
  },
  it: {
    navBook: "Pianifica il transfer", navTrack: "Segui la prenotazione", navTeam: "Accesso del team", eyebrow: "Aeroporto di Antalya · Executive VIP Transfer",
    title: "Arriva ad Antalya\ncon comfort esecutivo.", lead: "Transfer VIP corporate con accoglienza privata, gestione bagagli e veicoli premium.", primary: "Pianifica il transfer", secondary: "Segui la prenotazione", note: "Preventivo fermo in pochi minuti · nessun costo nascosto prima della conferma",
    cardEyebrow: "Prenotazione rapida e trasparente", cardTitle: "Dove deve arrivare il tuo transfer?", from: "Ritiro", fromValue: "Aeroporto di Antalya (AYT)", to: "Destinazione", toPlaceholder: "Inserisci hotel, villa o indirizzo aziendale", date: "Data del transfer", guests: "Passeggeri", guestsValue: "1–6 persone", quote: "Visualizza preventivo e continua", cardFoot: "Il totale completo viene mostrato prima della conferma, senza costi nascosti.",
    trustTitle: "Servizio premium per ogni arrivo executive.", trustLead: "Coordinazione del volo, accoglienza dedicata e ospitalità professionale per un transfer fluido.", features: [["01", "Servizio executive", "Autisti professionisti e veicoli premium per un trasferimento porta a porta impeccabile."], ["02", "Coordinazione volo", "Condividi i dettagli del volo e il team adatterà l’arrivo in tempo reale."], ["03", "Accoglienza discreta", "Il tuo autista ti accoglie per nome e ti accompagna con supporto bagagli."]], stat1: "24/7", stat1Label: "supporto operativo", stat2: "15+", stat2Label: "copertura linguistica", stat3: "4,9/5", stat3Label: "soddisfazione", footer: "Transfer VIP executive dall’aeroporto di Antalya in tutta la regione del Mediterraneo.", footerCta: "Pianifica il tuo viaggio con fiducia →",
  },
  pt: {
    navBook: "Reservar transfer", navTrack: "Acompanhar reserva", navTeam: "Acesso da equipa", eyebrow: "Aeroportos da Turquia · transfer VIP 24/7",
    title: "Deixe a sua viagem\ncomeçar bem.", lead: "Um transfer seguro, pontual e personalizado dos principais aeroportos da Turquia até ao seu hotel.", primary: "Planear transfer", secondary: "Acompanhar reserva", note: "Obtenha um preço claro em minutos · Sem pagamento antecipado",
    cardEyebrow: "Reserva rápida", cardTitle: "De que aeroporto parte?", from: "Partida", fromValue: "Selecione um aeroporto", to: "Destino", toPlaceholder: "Escolha hotel ou zona", date: "Data do transfer", guests: "Passageiros", guestsValue: "1–6 pessoas", quote: "Ver preço e continuar", cardFoot: "O valor total estará visível antes da reserva.",
    trustTitle: "Mais do que um transfer: uma chegada bem planeada.", trustLead: "Uma experiência tranquila e simples, pensada para o seu voo, bagagem e horário.", features: [["01", "Preço transparente", "Veja o valor total antes de reservar, sem taxas inesperadas."], ["02", "Acompanhamento do voo", "Partilhe os dados do voo e acompanharemos a sua chegada."], ["03", "Receção pessoal", "Será recebido pelo nome e levado confortavelmente até ao hotel."]], stat1: "24/7", stat1Label: "suporte operacional", stat2: "21 idiomas", stat2Label: "comunicação com hóspedes", stat3: "4,9/5", stat3Label: "satisfação", footer: "Viagens tranquilas e fiáveis dos aeroportos da Turquia para todo o Mediterrâneo.", footerCta: "Planear a próxima viagem →",
  },
  fr: {
    navBook: "Planifier un transfert", navTrack: "Suivre la réservation", navTeam: "Connexion équipe", eyebrow: "Aéroport d’Antalya · Executive VIP Transfer",
    title: "Arrivez à Antalya\navec un confort exécutif.", lead: "Transfert VIP professionnel avec accueil privé, prise en charge des bagages et véhicules premium.", primary: "Planifier le transfert", secondary: "Suivre ma réservation", note: "Devis ferme en quelques minutes · aucun frais caché avant confirmation",
    cardEyebrow: "Réservation rapide et transparente", cardTitle: "Où devons-nous diriger votre transfert ?", from: "Prise en charge", fromValue: "Aéroport d’Antalya (AYT)", to: "Destination", toPlaceholder: "Saisissez hôtel, villa ou adresse entreprise", date: "Date du transfert", guests: "Passagers", guestsValue: "1 à 6 personnes", quote: "Voir le devis et continuer", cardFoot: "Le montant total s’affiche avant confirmation, sans frais cachés.",
    trustTitle: "Un service premium pour chaque arrivée exécutive.", trustLead: "Coordination de vol, accueil dédié et hospitalité professionnelle pour un transfert fluide.", features: [["01", "Service exécutif", "Chauffeurs professionnels et véhicules premium pour un transfert porte-à-porte impeccable."], ["02", "Coordination des vols", "Partagez vos informations de vol et notre équipe ajuste votre arrivée en temps réel."], ["03", "Accueil discret", "Votre chauffeur vous accueille par votre nom et vous accompagne avec prise en charge des bagages."]], stat1: "24/7", stat1Label: "support opérationnel", stat2: "15+", stat2Label: "couverture linguistique", stat3: "4,9/5", stat3Label: "satisfaction clients", footer: "Transfert VIP exécutif de l’aéroport d’Antalya à travers la Méditerranée.", footerCta: "Planifiez votre voyage en toute confiance →",
  },
  ko: {
    navBook: "이동 예약", navTrack: "예약 조회", navTeam: "팀 로그인", eyebrow: "튀르키예 공항 · 24시간 VIP 이동 서비스",
    title: "여행의 시작을\n편안하게.", lead: "튀르키예 주요 공항에서 호텔까지 안전하고 정확한 맞춤 이동 서비스를 제공합니다.", primary: "이동 계획하기", secondary: "예약 조회하기", note: "몇 분 만에 명확한 요금 확인 · 선결제 불필요",
    cardEyebrow: "빠른 예약", cardTitle: "어느 공항에서 출발하시나요?", from: "출발지", fromValue: "공항을 선택하세요", to: "도착지", toPlaceholder: "호텔 또는 지역 선택", date: "이동 날짜", guests: "승객", guestsValue: "1–6명", quote: "요금 확인 후 계속", cardFoot: "예약 전에 전체 금액을 확인할 수 있습니다.",
    trustTitle: "단순한 이동을 넘어, 잘 준비된 도착.", trustLead: "항공편과 수하물, 시간을 고려한 편안하고 간단한 서비스입니다.", features: [["01", "투명한 요금", "예약 전에 추가 비용 없이 전체 금액을 확인하세요."], ["02", "항공편 확인", "항공편 정보를 알려주시면 도착 시간을 확인합니다."], ["03", "맞춤 환영", "이름으로 맞이하고 편안하게 호텔까지 모셔다드립니다."]], stat1: "24시간", stat1Label: "운영 지원", stat2: "21개 언어", stat2Label: "고객 커뮤니케이션", stat3: "4.9/5", stat3Label: "고객 만족도", footer: "튀르키예 공항에서 지중해 전역까지 편안하고 믿을 수 있는 이동.", footerCta: "다음 여행 계획하기 →",
  },
  th: {
    navBook: "จองรถรับส่ง", navTrack: "ติดตามการจอง", navTeam: "เข้าสู่ระบบทีมงาน", eyebrow: "สนามบินในตุรกี · บริการรับส่ง VIP ตลอด 24 ชั่วโมง",
    title: "ให้การเดินทางของคุณ\nเริ่มต้นอย่างราบรื่น", lead: "บริการรับส่งที่ปลอดภัย ตรงเวลา และเป็นส่วนตัวจากสนามบินหลักในตุรกีถึงโรงแรมของคุณ", primary: "วางแผนการเดินทาง", secondary: "ติดตามการจอง", note: "รับราคาที่ชัดเจนภายในไม่กี่นาที · ไม่ต้องชำระเงินล่วงหน้า",
    cardEyebrow: "จองอย่างรวดเร็ว", cardTitle: "คุณเดินทางจากสนามบินใด?", from: "จุดรับ", fromValue: "เลือกสนามบิน", to: "ปลายทาง", toPlaceholder: "เลือกโรงแรมหรือพื้นที่", date: "วันที่เดินทาง", guests: "ผู้โดยสาร", guestsValue: "1–6 คน", quote: "ดูราคาและดำเนินการต่อ", cardFoot: "คุณจะเห็นราคารวมทั้งหมดก่อนจอง",
    trustTitle: "ไม่ใช่แค่การรับส่ง แต่คือการเดินทางถึงที่หมายอย่างราบรื่น", trustLead: "ประสบการณ์ที่เรียบง่ายและผ่อนคลาย ซึ่งออกแบบตามเที่ยวบิน สัมภาระ และเวลาของคุณ", features: [["01", "ราคาชัดเจน", "ดูราคารวมก่อนจอง โดยไม่มีค่าใช้จ่ายที่คาดไม่ถึง"], ["02", "ติดตามเที่ยวบิน", "แจ้งข้อมูลเที่ยวบิน แล้วทีมงานจะติดตามเวลาที่คุณมาถึง"], ["03", "ต้อนรับเป็นส่วนตัว", "ต้อนรับคุณด้วยชื่อและพาไปยังโรงแรมอย่างสะดวกสบาย"]], stat1: "24/7", stat1Label: "ฝ่ายปฏิบัติการ", stat2: "21 ภาษา", stat2Label: "สื่อสารกับผู้เข้าพัก", stat3: "4.9/5", stat3Label: "ความพึงพอใจ", footer: "เดินทางอย่างสบายใจและไว้วางใจได้จากสนามบินในตุรกีสู่ทุกมุมของเมดิเตอร์เรเนียน", footerCta: "วางแผนการเดินทางครั้งต่อไป →",
  },
  az: {
    navBook: "Transfer sifariş et", navTrack: "Sifarişi izlə", navTeam: "Komanda girişi", eyebrow: "Türkiyə hava limanları · 24/7 VIP transfer",
    title: "Səyahətiniz\nrahat başlasın.", lead: "Türkiyənin əsas hava limanlarından otelinizə təhlükəsiz, vaxtında və fərdi transfer.", primary: "Transferi planlaşdır", secondary: "Sifarişi izlə", note: "Bir neçə dəqiqəyə dəqiq qiymət alın · Əvvəlcədən ödəniş tələb olunmur",
    cardEyebrow: "Sürətli sifariş", cardTitle: "Hansı hava limanından yola düşürsünüz?", from: "Başlanğıc", fromValue: "Hava limanı seçin", to: "Təyinat", toPlaceholder: "Otel və ya ərazi seçin", date: "Transfer tarixi", guests: "Sərnişinlər", guestsValue: "1–6 nəfər", quote: "Qiymətə bax və davam et", cardFoot: "Sifarişdən əvvəl tam məbləği görəcəksiniz.",
    trustTitle: "Sadəcə transfer deyil, yaxşı planlaşdırılmış gəliş.", trustLead: "Uçuşunuza, baqajınıza və vaxtınıza uyğun sakit və sadə xidmət.", features: [["01", "Şəffaf qiymət", "Gözlənilməz əlavə ödəniş olmadan tam məbləği əvvəlcədən görün."], ["02", "Uçuş izləmə", "Uçuş məlumatlarını paylaşın, komandamız gəlişinizi izləsin."], ["03", "Fərdi qarşılama", "Adınızla qarşılanın və rahat şəkildə birbaşa otelə gedin."]], stat1: "24/7", stat1Label: "əməliyyat dəstəyi", stat2: "21 dil", stat2Label: "qonaq ünsiyyəti", stat3: "4.9/5", stat3Label: "qonaq məmnuniyyəti", footer: "Türkiyə hava limanlarından Aralıq dənizinin hər yerinə sakit və etibarlı səfərlər.", footerCta: "Növbəti səfəri planlaşdır →",
  },
  el: {
    navBook: "Κράτηση μεταφοράς", navTrack: "Παρακολούθηση κράτησης", navTeam: "Σύνδεση ομάδας", eyebrow: "Αεροδρόμια Τουρκίας · VIP μεταφορά 24/7",
    title: "Αφήστε το ταξίδι σας\nνα ξεκινήσει όμορφα.", lead: "Ασφαλής, έγκαιρη και προσωπική μεταφορά από τα κύρια αεροδρόμια της Τουρκίας στο ξενοδοχείο σας.", primary: "Σχεδιάστε τη μεταφορά", secondary: "Παρακολούθηση κράτησης", note: "Δείτε ξεκάθαρη τιμή σε λίγα λεπτά · Δεν απαιτείται προκαταβολή",
    cardEyebrow: "Γρήγορη κράτηση", cardTitle: "Από ποιο αεροδρόμιο αναχωρείτε;", from: "Αναχώρηση", fromValue: "Επιλέξτε αεροδρόμιο", to: "Προορισμός", toPlaceholder: "Επιλέξτε ξενοδοχείο ή περιοχή", date: "Ημερομηνία μεταφοράς", guests: "Επιβάτες", guestsValue: "1–6 άτομα", quote: "Δείτε τιμή και συνεχίστε", cardFoot: "Θα δείτε το συνολικό κόστος πριν από την κράτηση.",
    trustTitle: "Περισσότερο από μεταφορά: μια σωστά οργανωμένη άφιξη.", trustLead: "Μια ήρεμη και απλή εμπειρία, σχεδιασμένη γύρω από την πτήση, τις αποσκευές και τον χρόνο σας.", features: [["01", "Διαφανής τιμή", "Δείτε το συνολικό κόστος πριν από την κράτηση, χωρίς εκπλήξεις."], ["02", "Παρακολούθηση πτήσης", "Μοιραστείτε τα στοιχεία της πτήσης σας και θα παρακολουθήσουμε την άφιξή σας."], ["03", "Προσωπική υποδοχή", "Θα σας υποδεχθούμε ονομαστικά και θα σας μεταφέρουμε άνετα στο ξενοδοχείο."]], stat1: "24/7", stat1Label: "λειτουργική υποστήριξη", stat2: "21 γλώσσες", stat2Label: "επικοινωνία επισκεπτών", stat3: "4,9/5", stat3Label: "ικανοποίηση επισκεπτών", footer: "Ήρεμες και αξιόπιστες διαδρομές από τα αεροδρόμια της Τουρκίας σε όλη τη Μεσόγειο.", footerCta: "Σχεδιάστε το επόμενο ταξίδι →",
  },
  ka: {
    navBook: "ტრანსფერის დაჯავშნა", navTrack: "ჯავშნის თვალყურის დევნება", navTeam: "გუნდის შესვლა", eyebrow: "თურქეთის აეროპორტები · VIP ტრანსფერი 24/7",
    title: "დაე, თქვენი მოგზაურობა\nკომფორტულად დაიწყოს.", lead: "უსაფრთხო, პუნქტუალური და პერსონალური ტრანსფერი თურქეთის მთავარი აეროპორტებიდან თქვენს სასტუმრომდე.", primary: "ტრანსფერის დაგეგმვა", secondary: "ჯავშნის ნახვა", note: "მიიღეთ მკაფიო ფასი რამდენიმე წუთში · წინასწარი გადახდა საჭირო არ არის",
    cardEyebrow: "სწრაფი დაჯავშნა", cardTitle: "რომელი აეროპორტიდან მიემგზავრებით?", from: "გამგზავრება", fromValue: "აირჩიეთ აეროპორტი", to: "დანიშნულება", toPlaceholder: "აირჩიეთ სასტუმრო ან რაიონი", date: "ტრანსფერის თარიღი", guests: "მგზავრები", guestsValue: "1–6 ადამიანი", quote: "ფასის ნახვა და გაგრძელება", cardFoot: "სრულ ღირებულებას დაჯავშნამდე იხილავთ.",
    trustTitle: "ეს მხოლოდ ტრანსფერი არ არის — ეს კარგად დაგეგმილი ჩამოსვლაა.", trustLead: "მშვიდი და მარტივი გამოცდილება, რომელიც თქვენს ფრენას, ბარგსა და დროს ერგება.", features: [["01", "გამჭვირვალე ფასი", "დაჯავშნამდე იხილეთ სრული თანხა მოულოდნელი გადასახადების გარეშე."], ["02", "ფრენის მონიტორინგი", "გაგვიზიარეთ ფრენის მონაცემები და ჩვენი გუნდი ჩამოსვლას გააკონტროლებს."], ["03", "პერსონალური დახვედრა", "მასპინძელი სახელით შეგხვდებათ და სასტუმრომდე კომფორტულად მიგიყვანთ."]], stat1: "24/7", stat1Label: "ოპერაციული მხარდაჭერა", stat2: "28 ენა", stat2Label: "სტუმრებთან კომუნიკაცია", stat3: "4.9/5", stat3Label: "სტუმრების კმაყოფილება", footer: "მშვიდი და საიმედო მგზავრობა თურქეთის აეროპორტებიდან მთელ ხმელთაშუაზღვისპირეთში.", footerCta: "დაგეგმეთ შემდეგი მოგზაურობა →",
  },
  pl: {
    navBook: "Zarezerwuj transfer", navTrack: "Śledź rezerwację", navTeam: "Logowanie zespołu", eyebrow: "Lotniska w Turcji · transfer VIP 24/7",
    title: "Niech Twoja podróż\nzacznie się pięknie.", lead: "Bezpieczny, punktualny i indywidualny transfer z głównych lotnisk Turcji do hotelu.", primary: "Zaplanuj transfer", secondary: "Śledź rezerwację", note: "Otrzymaj jasną cenę w kilka minut · Bez przedpłaty",
    cardEyebrow: "Szybka rezerwacja", cardTitle: "Z którego lotniska wyruszasz?", from: "Odbiór", fromValue: "Wybierz lotnisko", to: "Miejsce docelowe", toPlaceholder: "Wybierz hotel lub region", date: "Data transferu", guests: "Pasażerowie", guestsValue: "1–6 osób", quote: "Zobacz cenę i przejdź dalej", cardFoot: "Pełną kwotę zobaczysz przed dokonaniem rezerwacji.",
    trustTitle: "To więcej niż transfer — to dobrze zaplanowany przyjazd.", trustLead: "Spokojna i prosta obsługa dopasowana do Twojego lotu, bagażu i czasu.", features: [["01", "Jasne ceny", "Zobacz pełną kwotę przed rezerwacją, bez ukrytych opłat."], ["02", "Śledzenie lotu", "Podaj dane lotu, a nasz zespół będzie monitorować przylot."], ["03", "Osobiste powitanie", "Gospodarz powita Cię po imieniu i wygodnie zawiezie do hotelu."]], stat1: "24/7", stat1Label: "wsparcie operacyjne", stat2: "28 języków", stat2Label: "kontakt z gośćmi", stat3: "4,9/5", stat3Label: "zadowolenie gości", footer: "Spokojne i niezawodne przejazdy z tureckich lotnisk nad całe Morze Śródziemne.", footerCta: "Zaplanuj kolejną podróż →",
  },
  hy: {
    navBook: "Ամրագրել տրանսֆեր", navTrack: "Հետևել ամրագրմանը", navTeam: "Թիմի մուտք", eyebrow: "Թուրքիայի օդանավակայաններ · VIP տրանսֆեր 24/7",
    title: "Թող ձեր ճանապարհորդությունը\nսկսվի հանգիստ։", lead: "Անվտանգ, ճշգրիտ և անհատական տրանսֆեր Թուրքիայի գլխավոր օդանավակայաններից դեպի ձեր հյուրանոց։", primary: "Պլանավորել տրանսֆերը", secondary: "Հետևել ամրագրմանը", note: "Ստացեք հստակ գին մի քանի րոպեում · Կանխավճար չի պահանջվում",
    cardEyebrow: "Արագ ամրագրում", cardTitle: "Ո՞ր օդանավակայանից եք մեկնում։", from: "Մեկնում", fromValue: "Ընտրեք օդանավակայանը", to: "Նպատակակետ", toPlaceholder: "Ընտրեք հյուրանոց կամ տարածք", date: "Տրանսֆերի ամսաթիվ", guests: "Ուղևորներ", guestsValue: "1–6 անձ", quote: "Դիտել գինը և շարունակել", cardFoot: "Ամբողջ արժեքը կտեսնեք ամրագրումից առաջ։",
    trustTitle: "Սա պարզապես տրանսֆեր չէ, այլ լավ պլանավորված ժամանում։", trustLead: "Հանգիստ և պարզ ծառայություն՝ ձեր չվերթին, ուղեբեռին և ժամանակին համապատասխան։", features: [["01", "Հստակ գին", "Ամրագրումից առաջ տեսեք ամբողջ արժեքը՝ առանց անակնկալ վճարների։"], ["02", "Չվերթի հետևում", "Տրամադրեք չվերթի տվյալները, և մեր թիմը կհետևի ժամանմանը։"], ["03", "Անձնական դիմավորում", "Ձեզ կդիմավորեն անունով և հարմարավետ կտեղափոխեն հյուրանոց։"]], stat1: "24/7", stat1Label: "գործառնական աջակցություն", stat2: "28 լեզու", stat2Label: "հյուրերի հետ կապ", stat3: "4.9/5", stat3Label: "հյուրերի գոհունակություն", footer: "Հանգիստ և վստահելի ուղևորություններ Թուրքիայի օդանավակայաններից դեպի Միջերկրական ծով։", footerCta: "Պլանավորել հաջորդ ուղևորությունը →",
  },
  sr: {
    navBook: "Rezerviši transfer", navTrack: "Prati rezervaciju", navTeam: "Prijava za tim", eyebrow: "Aerodromi u Turskoj · VIP transfer 24/7",
    title: "Neka vaše putovanje\npočne bezbrižno.", lead: "Bezbedan, tačan i ličan transfer sa glavnih aerodroma u Turskoj do vašeg hotela.", primary: "Planiraj transfer", secondary: "Prati rezervaciju", note: "Dobijte jasnu cenu za nekoliko minuta · Plaćanje unapred nije potrebno",
    cardEyebrow: "Brza rezervacija", cardTitle: "Sa kog aerodroma putujete?", from: "Polazak", fromValue: "Izaberite aerodrom", to: "Odredište", toPlaceholder: "Izaberite hotel ili oblast", date: "Datum transfera", guests: "Putnici", guestsValue: "1–6 osoba", quote: "Pogledaj cenu i nastavi", cardFoot: "Ukupan iznos videćete pre rezervacije.",
    trustTitle: "Više od transfera: dobro isplaniran dolazak.", trustLead: "Mirno i jednostavno iskustvo prilagođeno vašem letu, prtljagu i vremenu.", features: [["01", "Jasne cene", "Pogledajte ukupan iznos pre rezervacije, bez iznenadnih troškova."], ["02", "Praćenje leta", "Podelite podatke o letu, a naš tim će pratiti vaš dolazak."], ["03", "Lični doček", "Dočekaćemo vas po imenu i udobno odvesti direktno do hotela."]], stat1: "24/7", stat1Label: "operativna podrška", stat2: "28 jezika", stat2Label: "komunikacija sa gostima", stat3: "4,9/5", stat3Label: "zadovoljstvo gostiju", footer: "Mirna i pouzdana putovanja sa turskih aerodroma širom Mediterana.", footerCta: "Planirajte sledeće putovanje →",
  },
  mk: {
    navBook: "Резервирај трансфер", navTrack: "Следи резервација", navTeam: "Најава за тимот", eyebrow: "Аеродроми во Турција · VIP трансфер 24/7",
    title: "Нека вашето патување\nзапочне удобно.", lead: "Безбеден, точен и персонален трансфер од главните аеродроми во Турција до вашиот хотел.", primary: "Планирај трансфер", secondary: "Следи резервација", note: "Добијте јасна цена за неколку минути · Не е потребно авансно плаќање",
    cardEyebrow: "Брза резервација", cardTitle: "Од кој аеродром патувате?", from: "Поаѓање", fromValue: "Изберете аеродром", to: "Дестинација", toPlaceholder: "Изберете хотел или област", date: "Датум на трансфер", guests: "Патници", guestsValue: "1–6 лица", quote: "Види цена и продолжи", cardFoot: "Целосната сума ќе ја видите пред резервацијата.",
    trustTitle: "Повеќе од трансфер: добро испланирано пристигнување.", trustLead: "Мирно и едноставно искуство прилагодено на вашиот лет, багаж и време.", features: [["01", "Јасни цени", "Видете ја целосната сума пред резервацијата, без изненадувачки трошоци."], ["02", "Следење лет", "Споделете ги податоците за летот и нашиот тим ќе го следи пристигнувањето."], ["03", "Личен пречек", "Ќе ве пречекаме по име и удобно ќе ве однесеме директно до хотелот."]], stat1: "24/7", stat1Label: "оперативна поддршка", stat2: "28 јазици", stat2Label: "комуникација со гости", stat3: "4,9/5", stat3Label: "задоволство на гости", footer: "Мирни и сигурни патувања од турските аеродроми низ целиот Медитеран.", footerCta: "Планирајте го следното патување →",
  },
  bs: {
    navBook: "Rezerviši transfer", navTrack: "Prati rezervaciju", navTeam: "Prijava za tim", eyebrow: "Aerodromi u Turskoj · VIP transfer 24/7",
    title: "Neka vaše putovanje\npočne bezbrižno.", lead: "Siguran, tačan i personalizovan transfer sa glavnih aerodroma u Turskoj do vašeg hotela.", primary: "Planiraj transfer", secondary: "Prati rezervaciju", note: "Dobijte jasnu cijenu za nekoliko minuta · Plaćanje unaprijed nije potrebno",
    cardEyebrow: "Brza rezervacija", cardTitle: "Sa kojeg aerodroma putujete?", from: "Polazak", fromValue: "Odaberite aerodrom", to: "Odredište", toPlaceholder: "Odaberite hotel ili područje", date: "Datum transfera", guests: "Putnici", guestsValue: "1–6 osoba", quote: "Pogledaj cijenu i nastavi", cardFoot: "Ukupan iznos vidjet ćete prije rezervacije.",
    trustTitle: "Više od transfera: dobro isplaniran dolazak.", trustLead: "Mirno i jednostavno iskustvo prilagođeno vašem letu, prtljagu i vremenu.", features: [["01", "Jasne cijene", "Pogledajte ukupan iznos prije rezervacije, bez iznenadnih troškova."], ["02", "Praćenje leta", "Podijelite podatke o letu, a naš tim će pratiti vaš dolazak."], ["03", "Lični doček", "Dočekat ćemo vas po imenu i udobno odvesti direktno do hotela."]], stat1: "24/7", stat1Label: "operativna podrška", stat2: "28 jezika", stat2Label: "komunikacija s gostima", stat3: "4,9/5", stat3Label: "zadovoljstvo gostiju", footer: "Mirna i pouzdana putovanja s turskih aerodroma širom Mediterana.", footerCta: "Planirajte sljedeće putovanje →",
  },
  sq: {
    navBook: "Rezervo transferin", navTrack: "Ndiq rezervimin", navTeam: "Hyrja e ekipit", eyebrow: "Aeroportet e Turqisë · transfer VIP 24/7",
    title: "Le të fillojë udhëtimi juaj\nme qetësi.", lead: "Transfer i sigurt, në kohë dhe personal nga aeroportet kryesore të Turqisë drejt hotelit tuaj.", primary: "Planifiko transferin", secondary: "Ndiq rezervimin", note: "Merrni një çmim të qartë brenda pak minutash · Pa parapagim",
    cardEyebrow: "Rezervim i shpejtë", cardTitle: "Nga cili aeroport po udhëtoni?", from: "Nisja", fromValue: "Zgjidhni aeroportin", to: "Destinacioni", toPlaceholder: "Zgjidhni hotelin ose zonën", date: "Data e transferit", guests: "Pasagjerë", guestsValue: "1–6 persona", quote: "Shih çmimin dhe vazhdo", cardFoot: "Do të shihni shumën totale para rezervimit.",
    trustTitle: "Më shumë se një transfer: një mbërritje e planifikuar mirë.", trustLead: "Një përvojë e qetë dhe e thjeshtë, e përshtatur me fluturimin, bagazhet dhe kohën tuaj.", features: [["01", "Çmim i qartë", "Shihni shumën totale para rezervimit, pa tarifa të papritura."], ["02", "Ndjekja e fluturimit", "Ndani të dhënat e fluturimit dhe ekipi ynë do të ndjekë mbërritjen tuaj."], ["03", "Pritje personale", "Do t’ju presim me emër dhe do t’ju çojmë rehat direkt në hotel."]], stat1: "24/7", stat1Label: "mbështetje operative", stat2: "28 gjuhë", stat2Label: "komunikim me mysafirët", stat3: "4,9/5", stat3Label: "kënaqësia e mysafirëve", footer: "Udhëtime të qeta dhe të besueshme nga aeroportet e Turqisë në të gjithë Mesdheun.", footerCta: "Planifiko udhëtimin e radhës →",
  },
  hi: {
    navBook: "ट्रांसफर बुक करें", navTrack: "बुकिंग ट्रैक करें", navTeam: "टीम लॉगिन", eyebrow: "तुर्की के हवाई अड्डे · 24/7 VIP ट्रांसफर",
    title: "आपकी यात्रा\nसुकून से शुरू हो।", lead: "तुर्की के प्रमुख हवाई अड्डों से आपके होटल तक सुरक्षित, समय पर और व्यक्तिगत ट्रांसफर।", primary: "ट्रांसफर की योजना बनाएं", secondary: "बुकिंग ट्रैक करें", note: "कुछ ही मिनटों में स्पष्ट कीमत पाएं · अग्रिम भुगतान आवश्यक नहीं",
    cardEyebrow: "त्वरित बुकिंग", cardTitle: "आप किस हवाई अड्डे से यात्रा कर रहे हैं?", from: "प्रस्थान", fromValue: "हवाई अड्डा चुनें", to: "गंतव्य", toPlaceholder: "होटल या क्षेत्र चुनें", date: "ट्रांसफर की तारीख", guests: "यात्री", guestsValue: "1–6 लोग", quote: "कीमत देखें और आगे बढ़ें", cardFoot: "बुकिंग से पहले पूरी कीमत दिखाई जाएगी।",
    trustTitle: "सिर्फ ट्रांसफर नहीं, एक अच्छी तरह योजनाबद्ध आगमन।", trustLead: "आपकी उड़ान, सामान और समय के अनुसार शांत और सरल अनुभव।", features: [["01", "स्पष्ट कीमत", "बुकिंग से पहले बिना किसी अतिरिक्त शुल्क के पूरी कीमत देखें।"], ["02", "उड़ान निगरानी", "उड़ान की जानकारी साझा करें और हमारी टीम आपके आगमन पर नज़र रखेगी।"], ["03", "व्यक्तिगत स्वागत", "आपका नाम लेकर स्वागत किया जाएगा और आराम से होटल पहुंचाया जाएगा।"]], stat1: "24/7", stat1Label: "ऑपरेशनल सहायता", stat2: "38 भाषाएं", stat2Label: "मेहमानों से संवाद", stat3: "4.9/5", stat3Label: "मेहमान संतुष्टि", footer: "तुर्की के हवाई अड्डों से पूरे भूमध्यसागर तक शांत और भरोसेमंद यात्रा।", footerCta: "अगली यात्रा की योजना बनाएं →",
  },
  ur: {
    navBook: "ٹرانسفر بک کریں", navTrack: "بکنگ ٹریک کریں", navTeam: "ٹیم لاگ اِن", eyebrow: "ترکی کے ہوائی اڈے · 24/7 VIP ٹرانسفر",
    title: "آپ کا سفر\nاطمینان سے شروع ہو۔", lead: "ترکی کے بڑے ہوائی اڈوں سے آپ کے ہوٹل تک محفوظ، بروقت اور ذاتی ٹرانسفر۔", primary: "ٹرانسفر کی منصوبہ بندی کریں", secondary: "بکنگ ٹریک کریں", note: "چند منٹ میں واضح قیمت حاصل کریں · پیشگی ادائیگی ضروری نہیں",
    cardEyebrow: "فوری بکنگ", cardTitle: "آپ کس ہوائی اڈے سے روانہ ہو رہے ہیں؟", from: "روانگی", fromValue: "ہوائی اڈہ منتخب کریں", to: "منزل", toPlaceholder: "ہوٹل یا علاقہ منتخب کریں", date: "ٹرانسفر کی تاریخ", guests: "مسافر", guestsValue: "1–6 افراد", quote: "قیمت دیکھیں اور جاری رکھیں", cardFoot: "بکنگ سے پہلے مکمل رقم دکھائی جائے گی۔",
    trustTitle: "صرف ٹرانسفر نہیں، ایک اچھی طرح منظم آمد۔", trustLead: "آپ کی پرواز، سامان اور وقت کے مطابق پرسکون اور آسان تجربہ۔", features: [["01", "واضح قیمت", "بکنگ سے پہلے بغیر کسی اضافی فیس کے مکمل قیمت دیکھیں۔"], ["02", "پرواز کی نگرانی", "پرواز کی معلومات دیں اور ہماری ٹیم آپ کی آمد پر نظر رکھے گی۔"], ["03", "ذاتی استقبال", "آپ کا نام لے کر استقبال کیا جائے گا اور آرام سے ہوٹل پہنچایا جائے گا۔"]], stat1: "24/7", stat1Label: "آپریشن سپورٹ", stat2: "38 زبانیں", stat2Label: "مہمانوں سے رابطہ", stat3: "4.9/5", stat3Label: "مہمانوں کا اطمینان", footer: "ترکی کے ہوائی اڈوں سے بحیرہ روم کے تمام مقامات تک پُرسکون اور قابل اعتماد سفر۔", footerCta: "اگلے سفر کی منصوبہ بندی کریں ←",
  },
  bn: {
    navBook: "ট্রান্সফার বুক করুন", navTrack: "বুকিং ট্র্যাক করুন", navTeam: "টিম লগইন", eyebrow: "তুরস্কের বিমানবন্দর · ২৪/৭ VIP ট্রান্সফার",
    title: "আপনার যাত্রা\nস্বস্তিতে শুরু হোক।", lead: "তুরস্কের প্রধান বিমানবন্দর থেকে আপনার হোটেল পর্যন্ত নিরাপদ, সময়নিষ্ঠ ও ব্যক্তিগত ট্রান্সফার।", primary: "ট্রান্সফার পরিকল্পনা করুন", secondary: "বুকিং ট্র্যাক করুন", note: "কয়েক মিনিটে পরিষ্কার মূল্য পান · অগ্রিম পেমেন্টের প্রয়োজন নেই",
    cardEyebrow: "দ্রুত বুকিং", cardTitle: "আপনি কোন বিমানবন্দর থেকে যাত্রা করছেন?", from: "প্রস্থান", fromValue: "বিমানবন্দর নির্বাচন করুন", to: "গন্তব্য", toPlaceholder: "হোটেল বা এলাকা নির্বাচন করুন", date: "ট্রান্সফারের তারিখ", guests: "যাত্রী", guestsValue: "১–৬ জন", quote: "মূল্য দেখুন ও এগিয়ে যান", cardFoot: "বুকিংয়ের আগে সম্পূর্ণ মূল্য দেখতে পাবেন।",
    trustTitle: "শুধু ট্রান্সফার নয়, সুপরিকল্পিত আগমন।", trustLead: "আপনার ফ্লাইট, লাগেজ ও সময় অনুযায়ী শান্ত এবং সহজ অভিজ্ঞতা।", features: [["01", "স্বচ্ছ মূল্য", "কোনও অপ্রত্যাশিত চার্জ ছাড়াই বুকিংয়ের আগে সম্পূর্ণ মূল্য দেখুন।"], ["02", "ফ্লাইট পর্যবেক্ষণ", "ফ্লাইটের তথ্য দিন, আমাদের দল আপনার আগমন পর্যবেক্ষণ করবে।"], ["03", "ব্যক্তিগত অভ্যর্থনা", "নামে আপনাকে স্বাগত জানিয়ে আরামে হোটেলে পৌঁছে দেওয়া হবে।"]], stat1: "২৪/৭", stat1Label: "অপারেশন সহায়তা", stat2: "৩৮টি ভাষা", stat2Label: "অতিথি যোগাযোগ", stat3: "৪.৯/৫", stat3Label: "অতিথি সন্তুষ্টি", footer: "তুরস্কের বিমানবন্দর থেকে ভূমধ্যসাগরের সব গন্তব্যে শান্ত ও নির্ভরযোগ্য যাত্রা।", footerCta: "পরবর্তী ভ্রমণ পরিকল্পনা করুন →",
  },
  fa: {
    navBook: "رزرو ترانسفر", navTrack: "پیگیری رزرو", navTeam: "ورود تیم", eyebrow: "فرودگاه‌های ترکیه · ترانسفر VIP شبانه‌روزی",
    title: "سفر شما\nآرام آغاز شود.", lead: "ترانسفری امن، دقیق و شخصی از فرودگاه‌های اصلی ترکیه تا هتل شما.", primary: "برنامه‌ریزی ترانسفر", secondary: "پیگیری رزرو", note: "دریافت قیمت شفاف در چند دقیقه · بدون نیاز به پیش‌پرداخت",
    cardEyebrow: "رزرو سریع", cardTitle: "از کدام فرودگاه سفر می‌کنید؟", from: "مبدأ", fromValue: "فرودگاه را انتخاب کنید", to: "مقصد", toPlaceholder: "هتل یا منطقه را انتخاب کنید", date: "تاریخ ترانسفر", guests: "مسافران", guestsValue: "۱ تا ۶ نفر", quote: "مشاهده قیمت و ادامه", cardFoot: "پیش از رزرو، مبلغ کامل را مشاهده می‌کنید.",
    trustTitle: "بیش از یک ترانسفر؛ ورودِ دقیق و برنامه‌ریزی‌شده.", trustLead: "تجربه‌ای آرام و ساده متناسب با پرواز، بار و زمان شما.", features: [["01", "قیمت شفاف", "مبلغ کامل را پیش از رزرو و بدون هزینه‌های غافلگیرکننده ببینید."], ["02", "پیگیری پرواز", "اطلاعات پرواز را ارسال کنید تا تیم ما زمان ورودتان را پیگیری کند."], ["03", "استقبال شخصی", "با نام شما استقبال می‌کنیم و با آسایش مستقیم به هتل می‌رسانیم."]], stat1: "24/7", stat1Label: "پشتیبانی عملیات", stat2: "۳۸ زبان", stat2Label: "ارتباط با مهمان", stat3: "4.9/5", stat3Label: "رضایت مهمانان", footer: "سفری آرام و قابل اعتماد از فرودگاه‌های ترکیه به سراسر مدیترانه.", footerCta: "برنامه‌ریزی سفر بعدی ←",
  },
  he: {
    navBook: "הזמנת הסעה", navTrack: "מעקב אחר הזמנה", navTeam: "כניסת צוות", eyebrow: "נמלי התעופה בטורקיה · הסעת VIP 24/7",
    title: "שהמסע שלכם\nיתחיל ברוגע.", lead: "הסעה בטוחה, מדויקת ואישית מנמלי התעופה המרכזיים בטורקיה אל המלון שלכם.", primary: "תכנון הסעה", secondary: "מעקב אחר ההזמנה", note: "קבלו מחיר ברור בתוך דקות · אין צורך בתשלום מראש",
    cardEyebrow: "הזמנה מהירה", cardTitle: "מאיזה שדה תעופה אתם יוצאים?", from: "איסוף", fromValue: "בחרו שדה תעופה", to: "יעד", toPlaceholder: "בחרו מלון או אזור", date: "תאריך ההסעה", guests: "נוסעים", guestsValue: "1–6 אנשים", quote: "הצגת מחיר והמשך", cardFoot: "המחיר המלא יוצג לפני ההזמנה.",
    trustTitle: "יותר מהסעה: הגעה מתוכננת היטב.", trustLead: "חוויה רגועה ופשוטה המותאמת לטיסה, למטען ולזמן שלכם.", features: [["01", "מחיר שקוף", "ראו את המחיר המלא לפני ההזמנה, ללא חיובים מפתיעים."], ["02", "מעקב טיסה", "שתפו את פרטי הטיסה והצוות שלנו יעקוב אחר ההגעה."], ["03", "קבלת פנים אישית", "נפגוש אתכם בשמכם וניקח אתכם בנוחות ישירות למלון."]], stat1: "24/7", stat1Label: "תמיכה תפעולית", stat2: "38 שפות", stat2Label: "תקשורת עם אורחים", stat3: "4.9/5", stat3Label: "שביעות רצון אורחים", footer: "נסיעות רגועות ואמינות מנמלי התעופה בטורקיה לכל רחבי הים התיכון.", footerCta: "תכננו את הנסיעה הבאה ←",
  },
  bg: {
    navBook: "Резервирайте трансфер", navTrack: "Проследете резервация", navTeam: "Вход за екипа", eyebrow: "Летища в Турция · VIP трансфер 24/7",
    title: "Нека пътуването ви\nзапочне спокойно.", lead: "Сигурен, точен и персонален трансфер от основните летища в Турция до вашия хотел.", primary: "Планирайте трансфера", secondary: "Проследете резервацията", note: "Получете ясна цена за минути · Не се изисква предплащане",
    cardEyebrow: "Бърза резервация", cardTitle: "От кое летище пътувате?", from: "Отпътуване", fromValue: "Изберете летище", to: "Дестинация", toPlaceholder: "Изберете хотел или район", date: "Дата на трансфера", guests: "Пътници", guestsValue: "1–6 души", quote: "Вижте цена и продължете", cardFoot: "Ще видите пълната сума преди резервация.",
    trustTitle: "Повече от трансфер: добре планирано пристигане.", trustLead: "Спокойно и лесно преживяване, съобразено с вашия полет, багаж и време.", features: [["01", "Ясни цени", "Вижте пълната цена преди резервация, без изненадващи такси."], ["02", "Проследяване на полета", "Споделете данните за полета и екипът ни ще следи пристигането."], ["03", "Лично посрещане", "Ще ви посрещнем по име и удобно ще ви отведем до хотела."]], stat1: "24/7", stat1Label: "оперативна поддръжка", stat2: "38 езика", stat2Label: "комуникация с гости", stat3: "4,9/5", stat3Label: "удовлетвореност", footer: "Спокойни и надеждни пътувания от турските летища до цялото Средиземноморие.", footerCta: "Планирайте следващото пътуване →",
  },
  cs: {
    navBook: "Rezervovat transfer", navTrack: "Sledovat rezervaci", navTeam: "Přihlášení týmu", eyebrow: "Turecká letiště · VIP transfer 24/7",
    title: "Ať vaše cesta\nzačne pohodlně.", lead: "Bezpečný, přesný a osobní transfer z hlavních tureckých letišť do vašeho hotelu.", primary: "Naplánovat transfer", secondary: "Sledovat rezervaci", note: "Získejte jasnou cenu během několika minut · Bez platby předem",
    cardEyebrow: "Rychlá rezervace", cardTitle: "Z kterého letiště cestujete?", from: "Odjezd", fromValue: "Vyberte letiště", to: "Cíl", toPlaceholder: "Vyberte hotel nebo oblast", date: "Datum transferu", guests: "Cestující", guestsValue: "1–6 osob", quote: "Zobrazit cenu a pokračovat", cardFoot: "Celkovou cenu uvidíte před rezervací.",
    trustTitle: "Více než transfer: dobře naplánovaný příjezd.", trustLead: "Klidná a jednoduchá služba přizpůsobená vašemu letu, zavazadlům a času.", features: [["01", "Jasné ceny", "Celkovou cenu vidíte před rezervací, bez překvapivých poplatků."], ["02", "Sledování letu", "Sdílejte údaje o letu a náš tým bude sledovat váš přílet."], ["03", "Osobní přivítání", "Přivítáme vás jménem a pohodlně odvezeme přímo do hotelu."]], stat1: "24/7", stat1Label: "provozní podpora", stat2: "38 jazyků", stat2Label: "komunikace s hosty", stat3: "4,9/5", stat3Label: "spokojenost hostů", footer: "Klidné a spolehlivé cesty z tureckých letišť po celém Středomoří.", footerCta: "Naplánovat další cestu →",
  },
  hu: {
    navBook: "Transzfer foglalása", navTrack: "Foglalás követése", navTeam: "Csapat bejelentkezése", eyebrow: "Törökországi repülőterek · VIP transzfer 0–24",
    title: "Kezdődjön az utazása\nnyugodtan.", lead: "Biztonságos, pontos és személyes transzfer Törökország fő repülőtereiről a szállodájáig.", primary: "Transzfer tervezése", secondary: "Foglalás követése", note: "Néhány perc alatt átlátható árat kap · Előleg nem szükséges",
    cardEyebrow: "Gyors foglalás", cardTitle: "Melyik repülőtérről indul?", from: "Indulás", fromValue: "Válasszon repülőteret", to: "Úticél", toPlaceholder: "Válasszon szállodát vagy körzetet", date: "Transzfer dátuma", guests: "Utasok", guestsValue: "1–6 fő", quote: "Ár megtekintése és folytatás", cardFoot: "A teljes összeget foglalás előtt látja.",
    trustTitle: "Több mint transzfer: jól megtervezett érkezés.", trustLead: "Nyugodt és egyszerű élmény a repüléséhez, poggyászához és idejéhez igazítva.", features: [["01", "Átlátható ár", "Foglalás előtt láthatja a teljes árat, meglepetésdíjak nélkül."], ["02", "Járatkövetés", "Ossza meg járata adatait, csapatunk pedig figyeli érkezését."], ["03", "Személyes fogadás", "Névre szólóan fogadjuk, és kényelmesen a szállodához visszük."]], stat1: "0–24", stat1Label: "operatív támogatás", stat2: "38 nyelv", stat2Label: "vendégkommunikáció", stat3: "4,9/5", stat3Label: "vendégelégedettség", footer: "Nyugodt és megbízható utazás a török repülőterekről az egész Földközi-tenger térségébe.", footerCta: "Tervezze meg következő útját →",
  },
  sk: {
    navBook: "Rezervovať transfer", navTrack: "Sledovať rezerváciu", navTeam: "Prihlásenie tímu", eyebrow: "Letiská v Turecku · VIP transfer 24/7",
    title: "Nech vaša cesta\nzačne pohodlne.", lead: "Bezpečný, presný a osobný transfer z hlavných letísk v Turecku do vášho hotela.", primary: "Naplánovať transfer", secondary: "Sledovať rezerváciu", note: "Získajte jasnú cenu za pár minút · Platba vopred nie je potrebná",
    cardEyebrow: "Rýchla rezervácia", cardTitle: "Z ktorého letiska cestujete?", from: "Odchod", fromValue: "Vyberte letisko", to: "Cieľ", toPlaceholder: "Vyberte hotel alebo oblasť", date: "Dátum transferu", guests: "Cestujúci", guestsValue: "1–6 osôb", quote: "Zobraziť cenu a pokračovať", cardFoot: "Celkovú cenu uvidíte pred rezerváciou.",
    trustTitle: "Viac než transfer: dobre naplánovaný príchod.", trustLead: "Pokojná a jednoduchá služba prispôsobená vášmu letu, batožine a času.", features: [["01", "Jasné ceny", "Celkovú cenu uvidíte pred rezerváciou bez prekvapivých poplatkov."], ["02", "Sledovanie letu", "Zdieľajte údaje o lete a náš tím bude sledovať váš prílet."], ["03", "Osobné privítanie", "Privítame vás menom a pohodlne odvezieme priamo do hotela."]], stat1: "24/7", stat1Label: "prevádzková podpora", stat2: "38 jazykov", stat2Label: "komunikácia s hosťami", stat3: "4,9/5", stat3Label: "spokojnosť hostí", footer: "Pokojné a spoľahlivé cesty z tureckých letísk po celom Stredomorí.", footerCta: "Naplánovať ďalšiu cestu →",
  },
  hr: {
    navBook: "Rezervirajte transfer", navTrack: "Pratite rezervaciju", navTeam: "Prijava za tim", eyebrow: "Turske zračne luke · VIP transfer 24/7",
    title: "Neka vaše putovanje\npočne bezbrižno.", lead: "Siguran, točan i personaliziran transfer iz glavnih turskih zračnih luka do vašeg hotela.", primary: "Planirajte transfer", secondary: "Pratite rezervaciju", note: "Dobijte jasnu cijenu za nekoliko minuta · Plaćanje unaprijed nije potrebno",
    cardEyebrow: "Brza rezervacija", cardTitle: "S koje zračne luke putujete?", from: "Polazak", fromValue: "Odaberite zračnu luku", to: "Odredište", toPlaceholder: "Odaberite hotel ili područje", date: "Datum transfera", guests: "Putnici", guestsValue: "1–6 osoba", quote: "Pogledajte cijenu i nastavite", cardFoot: "Ukupan iznos vidjet ćete prije rezervacije.",
    trustTitle: "Više od transfera: dobro isplaniran dolazak.", trustLead: "Mirno i jednostavno iskustvo prilagođeno vašem letu, prtljazi i vremenu.", features: [["01", "Jasne cijene", "Pogledajte ukupnu cijenu prije rezervacije, bez iznenadnih troškova."], ["02", "Praćenje leta", "Podijelite podatke o letu i naš će tim pratiti vaš dolazak."], ["03", "Osobni doček", "Dočekat ćemo vas po imenu i udobno odvesti izravno do hotela."]], stat1: "24/7", stat1Label: "operativna podrška", stat2: "38 jezika", stat2Label: "komunikacija s gostima", stat3: "4,9/5", stat3Label: "zadovoljstvo gostiju", footer: "Mirna i pouzdana putovanja s turskih zračnih luka diljem Mediterana.", footerCta: "Isplanirajte sljedeće putovanje →",
  },
} as const;

export type Messages = (typeof fallbackMessages)["tr"];

/**
 * Fetches UI messages for a given locale.
 * It first tries to get them from the CMS. If that fails (e.g., not configured yet),
 * it falls back to the hardcoded messages in this file.
 */
export async function getMessages(locale: Locale): Promise<Messages> {
  const cmsMessages = await getLocaleMessages(locale);
  const fallback = fallbackMessages[locale as keyof typeof fallbackMessages] || fallbackMessages.en;

  // Merge CMS messages over the fallback to ensure all keys are present.
  return { ...fallback, ...cmsMessages };
}
