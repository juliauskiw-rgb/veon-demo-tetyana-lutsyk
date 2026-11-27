// All texts and facts come from veon/client.json (fact ids in comments). Nothing here is invented.

export const NOTE = "Розділ у розробці";

// company.contacts (C-F… contacts block)
export const contacts = {
  name: "Центр естетичної медицини Тетяни Луцик",
  phoneText: "+38 (073) 43 51 121",
  phoneShort: "073 43 51 121",
  tel: "tel:+380734351121",
  email: "lutsyktetyana20@gmail.com",
  mailto: "mailto:lutsyktetyana20@gmail.com",
  address: "вул. Хімічна 4",
  city: "Львів",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.%20%D0%A5%D1%96%D0%BC%D1%96%D1%87%D0%BD%D0%B0%2C%204%2C%20%D0%9B%D1%8C%D0%B2%D1%96%D0%B2",
  instagram: "https://www.instagram.com/lutsyk_aesthetic_center/",
  facebook: "https://www.facebook.com/lutsykstudio/", // C-R006: canonical address
  hoursLine: "Пн–Пт 10:00–20:00, Сб 09:00–18:00, Нд — вихідний",
};

// company.contacts.hours; day index as in Date.getDay() (0 = неділя)
export const week = [
  { d: 1, name: "Понеділок", hours: "10:00–20:00", close: "20:00" },
  { d: 2, name: "Вівторок", hours: "10:00–20:00", close: "20:00" },
  { d: 3, name: "Середа", hours: "10:00–20:00", close: "20:00" },
  { d: 4, name: "Четвер", hours: "10:00–20:00", close: "20:00" },
  { d: 5, name: "Пʼятниця", hours: "10:00–20:00", close: "20:00" },
  { d: 6, name: "Субота", hours: "09:00–18:00", close: "18:00" },
  { d: 0, name: "Неділя", hours: "вихідний", close: "" },
];

// Anchors of the page (concept §8 «Навигация»)
export const nav = [
  { href: "#problemy", label: "Проблеми", depth: "Поверхня" },
  { href: "#poslugy", label: "Послуги і ціни", depth: "Дерма" },
  { href: "#likari", label: "Лікарі", depth: "Лікарі" },
  { href: "#obladnannya", label: "Обладнання", depth: "Апарати" },
  { href: "#kontakty", label: "Контакти", depth: "Адреса" },
];

// Real requests from the client's «Проблеми» pages (C-F011; home-desktop-s02.png, seo/data/crawl.json)
export const problems = [
  {
    id: "face",
    label: "Обличчя",
    items: [
      "Звузити розширені пори",
      "Зволожити суху шкіру обличчя",
      "Розгладити кисетні зморшки",
      "Підтягнути овал обличчя і прибрати брилі",
      "Прибрати мішки під очима",
      "Позбутися мелазми",
    ],
  },
  {
    id: "body",
    label: "Тіло",
    items: [
      "Прибрати целюліт",
      "Прибрати розтяжки",
      "Підтягнути обвислу шкіру",
      "Позбутися прищів на спині",
      "Зменшити пітливість",
      "Прибрати набряки",
    ],
  },
  {
    id: "hair",
    label: "Волосся",
    items: [
      "Зупинити випадіння волосся",
      "Зробити рідке волосся густішим",
      "Посічені кінчики волосся",
      "Тьмяний колір волосся",
      "Свербіж шкіри голови",
      "Видалення небажаного волосся",
    ],
  },
];

// Price list, company.products_services (C-F010). price = number «від», null = not given on the site.
export type Service = { name: string; price: number | null };
export const priceList: { id: string; name: string; items: Service[] }[] = [
  { id: "inyekciyi", name: "Інʼєкції краси", items: [
    { name: "Ботулінотерапія", price: 3200 },
    { name: "Біоревіталізація", price: 4000 },
    { name: "Збільшення губ", price: 7200 },
  ] },
  { id: "kontur", name: "Контурна пластика", items: [
    { name: "SMAS-ліфтинг", price: 5100 },
    { name: "Інʼєкційна контурна пластика", price: 6100 },
    { name: "Підтяжка обличчя нитками Aptos", price: 9500 },
    { name: "Безопераційна ринопластика", price: 12500 },
    { name: "Контурна пластика Radiesse", price: 13250 },
    { name: "Ліфтинг обличчя HarmonyCa", price: 13250 },
  ] },
  { id: "kosmetologiya", name: "Косметологія обличчя", items: [
    { name: "Лазерне видалення судин", price: 650 },
    { name: "Мікротоки", price: 850 },
    { name: "Доглядові процедури Forlle’d", price: 850 },
    { name: "Проколювання вух", price: 900 },
    { name: "Фототерапія IPL", price: 1000 },
    { name: "Доглядові процедури", price: 1100 },
    { name: "Мезотерапія обличчя", price: 1200 },
    { name: "Плазмоліфтинг", price: 1500 },
    { name: "HydraFacial", price: 2000 },
    { name: "Гідропілінг", price: 2500 },
    { name: "Тріада", price: 4400 },
    { name: "Ліфтинг обличчя Agnes", price: 6500 },
    { name: "Плазмотерапія Endoret PRGF", price: 6500 },
    { name: "RF-ліфтинг обличчя", price: 10000 },
  ] },
  { id: "dermatologiya", name: "Дерматологія", items: [
    { name: "Діагностика і видалення новоутворів", price: 400 },
    { name: "Дерматохірургія", price: 550 },
    { name: "Видалення бородавок лазером", price: 650 },
    { name: "Консультація дерматолога", price: 850 },
    { name: "Цифрова дерматоскопія Foto Finder", price: 900 },
    { name: "Лазерне шліфування рубців", price: 1000 },
    { name: "Лазерне шліфування шкіри Dermablate", price: 1000 },
    { name: "Видалення судин на ногах", price: 1000 },
    { name: "Лікування гіперпігментації", price: 1100 },
  ] },
  { id: "pilingy", name: "Пілінги", items: [
    { name: "Карбоновий", price: 1000 },
    { name: "Пілінг обличчя", price: 1100 },
    { name: "Simildiet Ferulico", price: 1100 },
    { name: "Simildiet Azelaic", price: 1100 },
    { name: "Мигдалевий Simildiet", price: 1100 },
    { name: "Ферментний догляд GlyMed", price: 2000 },
  ] },
  { id: "chystka", name: "Чистка обличчя", items: [
    { name: "Доглядова", price: 1100 },
    { name: "Апаратна", price: 1100 },
    { name: "Механічна", price: 1550 },
  ] },
  { id: "ginekologiya", name: "Гінекологія", items: [
    { name: "Фолікулометрія", price: 500 },
    { name: "Консультація гінеколога", price: 750 },
    { name: "УЗД органів малого тазу", price: 750 },
    { name: "Кольпоскопія", price: 1200 },
    { name: "Встановлення ВМС Мірена", price: 2500 },
    { name: "Інтимна пластика та вагінальне лазерне омолодження", price: 7500 },
  ] },
  { id: "tryhologiya", name: "Трихологія", items: [
    { name: "Консультація трихолога", price: 750 },
    { name: "Мезотерапія волосся", price: 1200 },
    { name: "Лікування випадіння волосся", price: 1200 },
  ] },
  { id: "volossya", name: "Видалення волосся", items: [
    { name: "Лазерна епіляція", price: 190 },
  ] },
  { id: "figura", name: "Корекція фігури", items: [
    { name: "RF-ліфтинг тіла", price: 750 },
    { name: "ICOONE Laser", price: 850 },
    { name: "Кріоліполіз Cristal", price: 1500 },
    { name: "TRUSCULPT Flex", price: 4300 },
    { name: "Ліфтинг та антицелюлітне моделювання тіла", price: null },
  ] },
  { id: "masazh", name: "Масаж", items: [
    { name: "Ручний масаж тіла", price: 600 },
    { name: "Рефлекторний масаж стоп", price: 950 },
    { name: "Ендосфера", price: 1000 },
    { name: "Масаж обличчя GYM", price: 1350 },
  ] },
  { id: "podologiya", name: "Подологія", items: [
    { name: "Послуги подолога", price: 600 },
  ] },
];

// C-F005, C-F006
export const founder = {
  name: "Луцик Тетяна Олександрівна",
  role: "Засновниця центру, лікар дерматовенеролог, практикуючий косметолог-естетист",
};
export const team = [
  { name: "Мантошко Ольга Миколаївна", role: "лікар-дерматовенеролог, трихолог" },
  { name: "Коростенська Ірина Вікторівна", role: "лікар-дерматолог, лікар естетичної медицини" },
  { name: "Уська Оксана Миколаївна", role: "лікар-дерматолог, косметолог" },
  { name: "Дружицька Анастасія Віталіївна", role: "лікар-дерматолог, дитячий дерматолог, подолог" },
  { name: "Самчук Ольга Андріївна", role: "дерматовенеролог, дерматохірург, лікар естетичної медицини" },
  { name: "Башмакова Анастасія Олександрівна", role: "лікар-дерматохірург" },
  { name: "Демʼянчук Уляна Юріївна", role: "лікар акушер-гінеколог" },
  { name: "Остасюк Яна Ярославівна", role: "лікар-подолог" },
  { name: "Задерецька Галина Ігорівна", role: "косметолог" },
  { name: "Кузьменко Катерина Олегівна", role: "спеціаліст корекції фігури, нутриціолог" },
  { name: "Хворова Світлана Юріївна", role: "масажист, спеціаліст з корекції фігури" },
];

// C-F009: 16 devices. Tiers are the studio's grouping by depth of action (to be confirmed by the centre's physician).
// note = description from the client's site; price = the matching service in C-F010 (only where the service names the device).
export type Device = { name: string; note?: string; price?: { label: string; from: number } };
export const tiers: { id: string; name: string; devices: Device[] }[] = [
  { id: "diag", name: "Діагностика поверхні", devices: [
    { name: "Foto Finder", price: { label: "Цифрова дерматоскопія", from: 900 } },
    { name: "Delta 20", note: "дерматоскоп" },
  ] },
  { id: "care", name: "Догляд за поверхнею", devices: [
    { name: "HydraFacial", price: { label: "HydraFacial", from: 2000 } },
    { name: "Glow Solution" },
    { name: "Bio-Therapeutic", note: "мікротоки", price: { label: "Мікротоки", from: 850 } },
  ] },
  { id: "skin", name: "Шкіра: пігмент, судини, волосся, рельєф", devices: [
    { name: "IPL Viora V30", price: { label: "Фототерапія IPL", from: 1000 } },
    { name: "Quadro Star Pro Yellow", note: "жовтий лазер для судин" },
    { name: "Dermablate", note: "ербієвий лазер", price: { label: "Лазерне шліфування шкіри", from: 1000 } },
    { name: "Mediostar Monolith", note: "діодний лазер" },
  ] },
  { id: "dermis", name: "Дерма: RF-ліфтинг", devices: [
    { name: "Endymed PRO MAX", note: "RF" },
    { name: "Agnes RF", price: { label: "Ліфтинг обличчя Agnes", from: 6500 } },
  ] },
  { id: "body", name: "Тіло: підшкірна клітковина", devices: [
    { name: "Cristal Criolipolis", price: { label: "Кріоліполіз Cristal", from: 1500 } },
    { name: "Trusculpt Flex", price: { label: "TRUSCULPT Flex", from: 4300 } },
    { name: "Icoone Laser", price: { label: "ICOONE Laser", from: 850 } },
    { name: "Ендосфера", price: { label: "Ендосфера", from: 1000 } },
  ] },
  { id: "smas", name: "SMAS", devices: [
    { name: "Ulthera system", note: "SMAS-ліфтинг" },
  ] },
];

export const formatPrice = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, " ");
