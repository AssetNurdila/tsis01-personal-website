/*
 * O‘zbekcha lug‘at (lotin yozuvi). Kalitlar tuzilishi en.js, ru.js va kk.js bilan bir xil bo‘lishi kerak.
 * Qo‘shimcha til (topshiriqda tavsiya etilgan, majburiy emas).
 * E’lon qilishdan oldin o‘zbek tili ona tili bo‘lgan odamga tekshirtiring.
 */
window.I18N = window.I18N || {};
window.I18N.uz = {
  meta: {
    home:       { title: 'Asset Nurdilla — KBTU, Axborot tizimlari', description: 'Asset Nurdilla — Qozog‘iston-Britaniya texnika universitetining «Axborot tizimlari» yo‘nalishi 3-kurs talabasining shaxsiy sayti.' },
    education:  { title: 'Ta’lim — Asset Nurdilla', description: 'Ta’lim: KBTU va maktab.' },
    subjects:   { title: 'Fanlar va portfolio — Asset Nurdilla', description: 'O‘rganilgan universitet fanlari va ularning qisqacha tavsifi.' },
    activities: { title: 'Faoliyat — Asset Nurdilla', description: 'Qiziqishlar, yutuqlar va darsdan tashqari faoliyat.' },
    projects:   { title: 'Loyihalar — Asset Nurdilla', description: 'Loyihalar va ko‘nikmalar isboti.' },
    plans:      { title: 'Kelajak rejalari — Asset Nurdilla', description: 'O‘qish va karyera rejalari.' },
    contact:    { title: 'Aloqa va maxfiylik — Asset Nurdilla', description: 'Bog‘lanish usullari va saytning maxfiylik siyosati.' },
    notFound:   { title: 'Sahifa topilmadi — Asset Nurdilla', description: 'Siz qidirgan sahifa mavjud emas.' }
  },

  ui: {
    skip: 'Asosiy mazmunga o‘tish',
    menuOpen: 'Menyuni ochish',
    menuClose: 'Menyuni yopish',
    navLabel: 'Asosiy navigatsiya',
    langLabel: 'Tilni tanlash',
    newTab: '(yangi oynada ochiladi)',
    footerBuilt: 'HTML, CSS va JavaScript yordamida qo‘lda yaratilgan.',
    privacyLink: 'Maxfiylik'
  },

  nav: {
    home: 'Bosh sahifa',
    education: 'Ta’lim',
    subjects: 'Fanlar',
    activities: 'Faoliyat',
    projects: 'Loyihalar',
    plans: 'Rejalar',
    contact: 'Aloqa'
  },

  profile: {
    name: 'Asset Nurdilla',
    role: 'KBTU, Axborot tizimlari',
    avatarAlt: 'Asset Nurdillaning chizilgan avatari'
  },

  home: {
    eyebrow: 'Salom, men',
    intro: 'Men Olmaotadagi Qozog‘iston-Britaniya texnika universitetida «Axborot tizimlari» yo‘nalishi bo‘yicha 3-kursda o‘qiyman. Restoranlar uchun bir nechta sayt va ichiga sun’iy intellekt chat-boti o‘rnatilgan rus tili bo‘yicha loyiha yaratganman. Hozir amaliyot yoki ish qidiryapman.',
    ctaProjects: 'Loyihalarim',
    ctaContact: 'Men bilan bog‘lanish',
    exploreTitle: 'Bo‘limlar',
    cardEducation: 'KBTU, mutaxassisligim va maktabim.',
    cardSubjects: 'O‘rgangan kurslarim.',
    cardActivities: 'Qiziqishlar, yutuqlar va to‘garaklar.',
    cardProjects: 'Men yaratgan ishlar.',
    cardPlans: 'Keyingi maqsadlarim.',
    cardContact: 'Men bilan qanday bog‘lanish mumkin.'
  },

  education: {
    eyebrow: 'Ta’lim',
    title: 'Qayerda o‘qiyman',
    lead: 'Maktabdan universitetgacha bo‘lgan yo‘lim.',
    items: [
      {
        period: '2024 – 2028 (rejaga ko‘ra)',
        title: 'Qozog‘iston-Britaniya texnika universiteti (KBTU)',
        place: 'Olmaota, Qozog‘iston',
        text: 'Axborot tizimlari · 3-kurs talabasi.'
      },
      {
        period: '2024-yilda tamomlaganman',
        title: '39-maktab',
        place: 'Taroz, Qozog‘iston',
        text: 'Maktabni 2024-yilda tamomlab, o‘sha yili KBTUga o‘qishga kirdim.'
      }
    ]
  },

  subjects: {
    eyebrow: 'Fanlar va portfolio',
    title: 'Nimalarni o‘rgandim',
    lead: 'Tanlangan universitet kurslari va ularning mazmuni.',
    items: [
      { tag: 'Joriy semestr', title: 'Dasturiy injiniring (Software Engineering)', text: 'Talablar, loyihalash va UML, testlash, Agile rejalashtirish hamda sun’iy intellekt yordamida dasturlash. Ushbu sayt — kurs loyihasi.' },
      { tag: 'Tugatilgan kurs', title: 'Algoritmlar', text: 'Algoritmlarni loyihalash va tahlil qilish: saralash, qidirish, rekursiya, graf algoritmlari va murakkablikni baholash.' },
      { tag: 'Tugatilgan kurs', title: 'Ma’lumotlar bazalari', text: 'Relyatsion ma’lumotlar bazalarini loyihalash, SQL so‘rovlari, normallashtirish va MBBT bilan ishlash.' }
    ]
  },

  activities: {
    eyebrow: 'Faoliyat',
    title: 'Auditoriyadan tashqarida',
    lead: 'Bo‘sh vaqtimda nima bilan shug‘ullanaman va nimadan faxrlanaman.',
    groups: [
      {
        id: 'hobbies',
        title: 'Qiziqishlar',
        items: [
          { title: 'Veb-dasturlash', year: '', text: 'Saytlar yaratish va sun’iy intellekt chat-botlari bilan tajriba o‘tkazish.' }
        ]
      },
      {
        id: 'achievements',
        title: 'Yutuqlar',
        items: [
          { title: 'KBTUga qabul qilinish', year: '2024', text: 'Qozog‘iston-Britaniya texnika universitetining «Axborot tizimlari» dasturiga qabul qilindim.' },
          { title: 'Restoranlar uchun saytlar', year: '', text: 'Restoranlar uchun bir nechta ishlaydigan sayt yaratdim.' }
        ]
      },
      {
        id: 'extracurricular',
        title: 'Darsdan tashqari faoliyat',
        items: [
          { title: 'Voleybol', year: '', text: 'Darsdan tashqari vaqtda voleybol o‘ynayman.' }
        ]
      }
    ]
  },

  projects: {
    eyebrow: 'Loyihalar',
    title: 'Men yaratgan ishlar',
    lead: 'Ko‘nikmalarimni ko‘rsatadigan loyihalar. Havolalar faqat ularni e’lon qilish xavfsiz bo‘lganda ko‘rsatiladi.',
    techLabel: 'Foydalanilgan texnologiyalar',
    open: 'Loyihani ochish',
    items: [
      {
        title: 'Ko‘p tilli shaxsiy sayt',
        text: 'Ushbu sayt. Talablar, dizayn va testlarni o‘zim yozdim, birinchi versiyasini sun’iy intellekt yordamchisi bilan yaratdim, har bir faylni tekshirdim va InfinityFree xostingiga HTTPS orqali joylashtirdim. Sayt qozoq, rus, ingliz va o‘zbek tillarida ishlaydi.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Mermaid UML', 'InfinityFree'],
        link: 'https://github.com/AssetNurdila/tsis01-personal-website',
        linkLabel: 'Manba kodi'
      },
      {
        title: 'Rus tili bo‘yicha SI chat-botli loyiha',
        text: 'Ichiga sun’iy intellekt chat-boti o‘rnatilgan rus tili bo‘yicha loyiha.',
        tech: ['SI chat-botini integratsiya qilish'],
        link: '',
        linkLabel: 'Loyihani ochish'
      },
      {
        title: 'Restoranlar uchun saytlar',
        text: 'Restoranlar uchun yaratilgan bir nechta sayt.',
        tech: ['Veb-dasturlash'],
        link: '',
        linkLabel: 'Loyihani ochish'
      }
    ]
  },

  plans: {
    eyebrow: 'Kelajak rejalari',
    title: 'Qayerga intilaman',
    lead: 'Yaqin yillar uchun maqsadlarim.',
    items: [
      { tag: 'O‘qish', title: 'Axborot tizimlari bo‘yicha bakalavriatni tamomlash', text: '2028-yilda KBTUni bitirish.' },
      { tag: 'Karyera', title: 'Amaliyot va ish', text: 'Avval amaliyot, keyin ish topish. Maqsadim — «Katta to‘rtlik» (Big Four) kompaniyalaridan birida ishlash.' }
    ]
  },

  contact: {
    eyebrow: 'Aloqa',
    title: 'Bog‘lanish',
    lead: 'Men bilan elektron pochta orqali bog‘lanish eng qulay. Odatda bir necha kun ichida javob beraman.',
    emailLabel: 'Elektron pochta',
    githubLabel: 'GitHub',
    privacyTitle: 'Maxfiylik',
    privacyText: 'Bu shaxsiy portfolio sayti. Saytning o‘zi analitika, kuzatuv vositalari yoki o‘z cookie fayllaridan foydalanmaydi va tashrif buyuruvchilarning shaxsiy ma’lumotlarini to‘plamaydi. Xosting provayderi (InfinityFree) botlardan himoya qilish uchun bitta texnik xavfsizlik cookie faylini (__test) o‘rnatadi; u kuzatuv uchun ishlatilmaydi. Keyingi safar sayt o‘sha tilda ochilishi uchun brauzeringiz faqat tanlangan tilni (local storage’da) saqlaydi. Saytdagi barcha ma’lumotlar men tomonimdan ixtiyoriy ravishda e’lon qilingan. Agar siz haqingizdagi ma’lumot o‘chirilishini istasangiz, menga elektron pochta orqali yozing.'
  },

  notFound: {
    eyebrow: '404-xato',
    title: 'Sahifa topilmadi',
    text: 'Siz qidirgan sahifa mavjud emas yoki boshqa joyga ko‘chirilgan.',
    back: 'Bosh sahifaga qaytish'
  }
};
