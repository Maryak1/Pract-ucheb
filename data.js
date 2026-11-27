export const campaigns = [
    {
        id: 1,
        title: "Весенняя акция -20%",
        status: "Отправлена",
        date: "2026-03-10",
        audience: "VIP-клиенты",
        channel: "Email",
        description: "Персональная скидка 20% на весеннюю коллекцию.",
        stats: { sent: 1200, opened: 684, clicked: 210 }
    },
    {
        id: 2,
        title: "Приветственная серия",
        status: "Отправлена",
        date: "2026-03-14",
        audience: "Новые подписчики",
        channel: "Email",
        description: "Знакомство с сервисом и бонус 500 баллов.",
        stats: { sent: 850, opened: 510, clicked: 195 }
    },
    {
        id: 3,
        title: "Брошенная корзина",
        status: "Запланирована",
        date: "2026-03-25",
        audience: "Неактивные 30 дней",
        channel: "Push",
        description: "Напоминание о товарах в корзине.",
        stats: { sent: 0, opened: 0, clicked: 0 }
    },
    {
        id: 4,
        title: "Дайджест обновлений",
        status: "Черновик",
        date: "2026-03-28",
        audience: "Все клиенты",
        channel: "Email",
        description: "Подборка новых функций CommuCRM.",
        stats: { sent: 0, opened: 0, clicked: 0 }
    },
    {
        id: 5,
        title: "Закрытая распродажа",
        status: "Отправлена",
        date: "2026-03-05",
        audience: "VIP-клиенты",
        channel: "SMS",
        description: "Ранний доступ к распродаже за 24 часа.",
        stats: { sent: 430, opened: 344, clicked: 140 }
    }
];

export const templates = [
    {
        id: 1,
        title: "Приветственное письмо",
        status: "Активен",
        category: "Онбординг",
        subject: "Добро пожаловать!",
        date: "2026-02-15",
        description: "Базовый шаблон с промокодом для новых клиентов."
    },
    {
        id: 2,
        title: "Промо-акция",
        status: "Активен",
        category: "Маркетинг",
        subject: "Ваша скидка ждёт",
        date: "2026-02-20",
        description: "Шаблон с таймером акции и кнопкой в каталог."
    },
    {
        id: 3,
        title: "Возврат клиента",
        status: "На проверке",
        category: "Реактивация",
        subject: "Заберите ваш бонус",
        date: "2026-03-01",
        description: "Письмо для давно не заходивших пользователей."
    }
];

export const segments = [
    {
        id: 1,
        title: "VIP-клиенты",
        status: "Активен",
        customerCount: 430,
        rule: "Покупки > 50 000 ₽",
        date: "2026-03-01",
        description: "Покупатели с высоким средним чеком."
    },
    {
        id: 2,
        title: "Новые подписчики",
        status: "Активен",
        customerCount: 850,
        rule: "Регистрация < 14 дней",
        date: "2026-03-12",
        description: "Недавно зарегистрированные пользователи."
    },
    {
        id: 3,
        title: "Неактивные 30 дней",
        status: "Активен",
        customerCount: 620,
        rule: "Нет заказов > 30 дней",
        date: "2026-03-15",
        description: "Аудитория для возврата."
    },
    {
        id: 4,
        title: "Все клиенты",
        status: "Активен",
        customerCount: 2450,
        rule: "Подписка = Да",
        date: "2026-03-18",
        description: "Полная база подписчиков."
    }
];