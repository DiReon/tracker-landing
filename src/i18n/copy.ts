export type Lang = 'ru' | 'en';

export interface Copy {
  htmlLang: string;
  ogLocale: string;
  meta: { title: string; description: string };
  nav: { features: string; how: string; pricing: string; faq: string; login: string; start: string };
  langSwitch: { label: string; href: string };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    secondary: string;
    trialNote: string;
    mock: { meal: string; items: string; kcal: string; burned: string; protein: string; carbs: string; fat: string; targets: string };
  };
  how: { title: string; lead: string; steps: { title: string; text: string }[] };
  features: { title: string; lead: string; items: { title: string; text: string }[] };
  pricing: {
    title: string;
    lead: string;
    currency: string;
    months: string;
    bestValue: string;
    perPlan: string;
    plans: { label: string; price: string }[];
    note: string;
    cta: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; text: string; cta: string };
  footer: {
    contacts: string;
    whatsapp: string;
    telegram: string;
    max: string;
    disclaimer: string;
    rights: string;
  };
  links: { login: string; register: string };
}

export const copy: Record<Lang, Copy> = {
  ru: {
    htmlLang: 'ru',
    ogLocale: 'ru_RU',
    meta: {
      title: 'Трекер питания — сфотографируйте еду и узнайте КБЖУ',
      description:
        'Трекер питания оценивает калории, белки, жиры и углеводы по фото, тексту или голосу. Поправьте результат словами и сохраните в дневник. 14 дней бесплатно.',
    },
    nav: {
      features: 'Возможности',
      how: 'Как это работает',
      pricing: 'Тарифы',
      faq: 'Вопросы',
      login: 'Войти',
      start: 'Попробовать',
    },
    langSwitch: { label: 'English', href: '/en/' },
    hero: {
      title: 'Сфотографируйте еду. Узнайте КБЖУ.',
      subtitle:
        'ИИ оценивает калории и нутриенты по фото, тексту или голосу. Поправьте результат обычными словами — и блюдо попадёт в дневник.',
      cta: 'Попробовать 14 дней бесплатно',
      secondary: 'Как это работает',
      trialNote: 'Без карты. Без автопродления.',
      mock: {
        meal: 'Куриный обед',
        items: '1 блюдо',
        kcal: 'ккал',
        burned: 'Сожжено',
        protein: 'Белки',
        carbs: 'Углеводы',
        fat: 'Жиры',
        targets: 'Цель: 1 800 ккал',
      },
    },
    how: {
      title: 'Как это работает',
      lead: 'Три шага от тарелки до дневника.',
      steps: [
        {
          title: 'Опишите или сфотографируйте',
          text: 'Загрузите фото, напишите или продиктуйте, что вы съели.',
        },
        {
          title: 'Проверьте оценку',
          text: 'ИИ покажет калории, белки, жиры и углеводы. Исправьте любой продукт фразой вроде «рис 150 г».',
        },
        {
          title: 'Сохраните в дневник',
          text: 'Блюдо попадает в дневник дня, а итоги и отклонения от цели считаются сами.',
        },
      ],
    },
    features: {
      title: 'Больше, чем подсчёт калорий',
      lead: 'Всё, что нужно, чтобы понимать свой рацион и видеть динамику.',
      items: [
        {
          title: 'Личные цели',
          text: 'ИИ рассчитает норму калорий и БЖУ по росту, весу, возрасту, активности и цели.',
        },
        {
          title: 'Итоги дня',
          text: 'Короткое резюме дня, когда вы отметите его завершённым.',
        },
        {
          title: 'Недельный обзор',
          text: 'Один успех, одна зона внимания и один шаг на следующую неделю.',
        },
        {
          title: 'Прогресс',
          text: 'Графики за 7, 30 и 90 дней: попадания в цель, сравнение с прошлым периодом и тренд.',
        },
        {
          title: 'Вес и вода',
          text: 'Записи веса со скользящим средним за 7 дней и учёт воды за день.',
        },
        {
          title: 'Активность',
          text: 'Тренировки и сожжённые калории показаны отдельно и не сдвигают вашу норму.',
        },
      ],
    },
    pricing: {
      title: 'Тарифы',
      lead: 'Сначала 14 дней бесплатно. Потом выберите срок — без автопродления, платите только когда хотите продолжать.',
      currency: 'Цены в рублях',
      months: 'мес.',
      bestValue: 'Лучшая цена',
      perPlan: 'за период',
      plans: [
        { label: '1 месяц', price: '399 ₽' },
        { label: '3 месяца', price: '999 ₽' },
        { label: '6 месяцев', price: '1 799 ₽' },
        { label: '12 месяцев', price: '2 999 ₽' },
      ],
      note: 'Оплата переводом на карту или по номеру телефона. Доступ открывается сразу после оплаты.',
      cta: 'Начать бесплатно',
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        {
          q: 'Насколько точен ИИ?',
          a: 'Оценка — это приближение: она зависит от фото и вашего описания. Если цифры расходятся с упаковкой, поправьте продукт — и пересчёт станет точнее.',
        },
        {
          q: 'Что будет после 14 дней?',
          a: 'Все ваши записи остаются на месте. Добавлять и редактировать блюда и пользоваться ИИ-функциями можно после оплаты. Просмотр данных доступен всегда.',
        },
        {
          q: 'Есть ли автопродление?',
          a: 'Нет. Вы оплачиваете выбранный срок и ничего не списывается без вашего действия.',
        },
        {
          q: 'Это медицинский совет?',
          a: 'Нет. Трекер помогает вести учёт и не заменяет врача или диетолога.',
        },
      ],
    },
    finalCta: {
      title: 'Попробуйте — это занимает минуту',
      text: 'Зарегистрируйтесь, запишите первый приём пищи и посмотрите, сколько в нём на самом деле.',
      cta: 'Начать 14 дней бесплатно',
    },
    footer: {
      contacts: 'Связаться с нами',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      max: 'Max',
      disclaimer: 'Трекер питания не является медицинским сервисом.',
      rights: 'Трекер питания',
    },
    links: {
      login: 'https://tracker-go.up.railway.app/auth/login',
      register: 'https://tracker-go.up.railway.app/auth/register',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    meta: {
      title: 'Nutrition Tracker — snap your meal, know your macros',
      description:
        'Nutrition Tracker estimates calories, protein, fat and carbs from a photo, text or voice. Correct the result in plain words and save it to your log. 14 days free.',
    },
    nav: {
      features: 'Features',
      how: 'How it works',
      pricing: 'Pricing',
      faq: 'FAQ',
      login: 'Log in',
      start: 'Try it',
    },
    langSwitch: { label: 'Русский', href: '/' },
    hero: {
      title: 'Snap your meal. Know your macros.',
      subtitle:
        'AI estimates calories and nutrients from a photo, text or voice. Correct the result in everyday words, and the meal goes straight into your log.',
      cta: 'Try 14 days free',
      secondary: 'How it works',
      trialNote: 'No card. No auto-renewal.',
      mock: {
        meal: 'Chicken lunch',
        items: '1 item',
        kcal: 'kcal',
        burned: 'Burned',
        protein: 'Protein',
        carbs: 'Carbs',
        fat: 'Fat',
        targets: 'Target: 1,800 kcal',
      },
    },
    how: {
      title: 'How it works',
      lead: 'Three steps from plate to log.',
      steps: [
        {
          title: 'Describe or snap it',
          text: 'Upload a photo, type or dictate what you ate.',
        },
        {
          title: 'Check the estimate',
          text: 'See calories, protein, fat and carbs. Fix any item with a phrase like “rice was 150 g”.',
        },
        {
          title: 'Save to your log',
          text: 'The meal lands in your day, and totals and target gaps are calculated for you.',
        },
      ],
    },
    features: {
      title: 'More than calorie counting',
      lead: 'Everything you need to understand your intake and see the trend.',
      items: [
        {
          title: 'Personal targets',
          text: 'AI sets calorie and macro targets from your height, weight, age, activity and goal.',
        },
        {
          title: 'Day summary',
          text: 'A short AI summary once you mark the day complete.',
        },
        {
          title: 'Weekly review',
          text: 'One win, one area to focus on, and one next step for the coming week.',
        },
        {
          title: 'Progress',
          text: 'Charts for 7, 30 and 90 days: days on target, comparison with the previous period and trend.',
        },
        {
          title: 'Weight and water',
          text: 'Weight entries with a 7-day average, plus daily water tracking.',
        },
        {
          title: 'Activity',
          text: 'Workouts and calories burned are shown separately and do not change your intake target.',
        },
      ],
    },
    pricing: {
      title: 'Pricing',
      lead: 'Start with 14 days free. Then pick a period — no auto-renewal, you pay only when you want to continue.',
      currency: 'Prices in euro',
      months: 'mo',
      bestValue: 'Best value',
      perPlan: 'per period',
      plans: [
        { label: '1 month', price: '€4' },
        { label: '3 months', price: '€10' },
        { label: '6 months', price: '€18' },
        { label: '12 months', price: '€30' },
      ],
      note: 'Pay by bank transfer, PayPal or Revolut. Access opens right after payment.',
      cta: 'Start free',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'How accurate is the AI?',
          a: 'Estimates are approximate: they depend on the photo and your description. If the numbers differ from the package, correct the item and the recalculation gets closer.',
        },
        {
          q: 'What happens after 14 days?',
          a: 'All your entries stay where they are. Adding and editing meals and using AI features requires a paid plan. Viewing your data is always available.',
        },
        {
          q: 'Is there auto-renewal?',
          a: 'No. You pay for the period you choose, and nothing is charged without your action.',
        },
        {
          q: 'Is this medical advice?',
          a: 'No. The tracker helps you keep a log and does not replace a doctor or a dietitian.',
        },
      ],
    },
    finalCta: {
      title: 'Give it a try — it takes a minute',
      text: 'Sign up, log your first meal and see what is actually in it.',
      cta: 'Start 14 days free',
    },
    footer: {
      contacts: 'Get in touch',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      max: 'Max',
      disclaimer: 'Nutrition Tracker is not a medical service.',
      rights: 'Nutrition Tracker',
    },
    links: {
      login: 'https://tracker-go.up.railway.app/auth/login',
      register: 'https://tracker-go.up.railway.app/auth/register',
    },
  },
};
