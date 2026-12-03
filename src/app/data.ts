export interface Game {
  id: string;
  title: string;
  genre: string;
  platform: string[];
  year: number;
  score: number;
  players: string;
  description: string;
  color: string;
  accent: string;
  badge?: string;
  developer: string;
  screenshots: string[];
}

export interface NewsSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  sourceName: string;
  sourceUrl: string;
  sections: NewsSection[];
}

const gameArt = (id: string) => `url('/images/games/${id}-1.svg') center / cover`;

export const GAMES: Game[] = [
  { id: 'neon-abyss', title: 'Neon Abyss', genre: 'Экшен', platform: ['PC', 'PS5'], year: 2025, score: 9.2, players: '24.8k', description: 'Погрузись в неоновый мегаполис, где каждая улица хранит тайну, а каждый выбор меняет ход истории. Собери свою команду, исследуй забытые районы и найди собственный путь домой.', color: gameArt('neon-abyss'), accent: '#ffcb47', badge: 'В тренде', developer: 'Neon Forge', screenshots: ['Ночной город', 'Последний рубеж', 'Город просыпается'] },
  { id: 'wild-frontier', title: 'Wild Frontier', genre: 'Приключения', platform: ['PC', 'Xbox'], year: 2024, score: 8.8, players: '18.2k', description: 'Большой и живой открытый мир ждёт своего исследователя. Пройди через суровые земли, собери друзей и оставь свой след на новой границе.', color: gameArt('wild-frontier'), accent: '#c4e59b', developer: 'Northstar Studio', screenshots: ['Новый горизонт', 'Дикие земли', 'Путь домой'] },
  { id: 'starfall-protocol', title: 'Starfall Protocol', genre: 'RPG', platform: ['PC', 'PS5'], year: 2025, score: 9.6, players: '31.5k', description: 'Команда первопроходцев отправляется за пределы известной галактики. Построй корабль, выбери союзников и реши, какое будущее заслуживает человечество.', color: gameArt('starfall-protocol'), accent: '#b5c3ff', badge: 'Выбор редакции', developer: 'Orbit Interactive', screenshots: ['Глубокий космос', 'Станция «Эхо»', 'Новая планета'] },
  { id: 'iron-kingdom', title: 'Iron Kingdom', genre: 'Стратегия', platform: ['PC'], year: 2023, score: 8.5, players: '12.3k', description: 'Возроди королевство из пепла. Развивай поселения, заключай союзы и веди свою армию к победе в пошаговой тактической кампании.', color: gameArt('iron-kingdom'), accent: '#ffda9d', developer: 'Foundry Games', screenshots: ['Крепость на рассвете', 'Совет генералов', 'Штурм цитадели'] },
  { id: 'drift-city', title: 'Drift City', genre: 'Гонки', platform: ['PC', 'PS5', 'Xbox'], year: 2024, score: 8.9, players: '9.7k', description: 'Ночная трасса принадлежит тем, кто не боится скорости. Настрой свой автомобиль, собери гараж мечты и докажи, кто здесь задаёт ритм.', color: gameArt('drift-city'), accent: '#ffa8c4', developer: 'Afterhours Studio', screenshots: ['Последний круг', 'Улицы после дождя', 'Стартовая решётка'] },
  { id: 'deep-echo', title: 'Deep Echo', genre: 'Инди', platform: ['PC', 'Switch'], year: 2025, score: 9.1, players: '7.4k', description: 'Тихая история о памяти, глубине и выборе. Спустись туда, куда не доходил свет, и попробуй расслышать ответы в шуме океана.', color: gameArt('deep-echo'), accent: '#a8fff0', badge: 'Скрытая жемчужина', developer: 'Stillwater', screenshots: ['Станция «Маяк»', 'Под толщей воды', 'Сигнал из глубины'] },
  { id: 'lunar-legacy', title: 'Lunar Legacy', genre: 'RPG', platform: ['PC', 'Switch'], year: 2022, score: 8.7, players: '5.6k', description: 'Исследуй лунные руины и собирай историю исчезнувшей цивилизации в красочной ролевой игре о маленькой экспедиции и больших открытиях.', color: gameArt('lunar-legacy'), accent: '#e6d4ff', developer: 'Moonlit Works', screenshots: ['Лунный сад', 'Древний архив', 'На обратной стороне'] },
  { id: 'grid-breaker', title: 'Gridbreaker', genre: 'Экшен', platform: ['PC', 'Xbox'], year: 2023, score: 8.3, players: '4.9k', description: 'Быстрый кооперативный экшен для тех, кому мало одной попытки. Сражайся с волнами противников, открывай новые умения и возвращайся сильнее.', color: gameArt('grid-breaker'), accent: '#ffab7b', developer: 'Checkpoint Zero', screenshots: ['Первый контакт', 'В центре событий', 'Код доступа'] },
];

export const NEWS: NewsItem[] = [
  {
    id: 'dune-blood-and-ice',
    category: 'Обновления',
    date: '2 декабря 2026',
    title: 'Dune: Awakening отправляет игроков на замёрзший север Арракиса',
    excerpt: 'Бесплатное расширение Blood and Ice вышло 1 декабря: на Арракисе появилась новая область Polar Sink, а выживать теперь нужно не только в жаре, но и в холоде.',
    image: '/images/news/dune-blood-and-ice.svg',
    readTime: '3 минуты',
    sourceName: 'Официальный сайт Dune: Awakening',
    sourceUrl: 'https://duneawakening.com/news/dune-awakening-blood-and-ice-expansion-patch-notes/',
    sections: [
      { heading: 'Новая область и правила выживания', paragraphs: ['Вышедшее 1 декабря бесплатное расширение Blood and Ice добавило Polar Sink — северную область Арракиса с тундрой и ледяной шапкой. Вместо постоянной борьбы с перегревом игрокам придётся искать тепло и готовиться к морозу.', 'В обновлении также появились новые контракты, противники, технологии для выживания и подземелье The Facility, расположенное глубоко в ледяной зоне.'] },
      { heading: 'Что ещё вошло в обновление', paragraphs: ['Разработчики добавили меню внутриигровых событий и новые производственные станции. По случаю запуска игрокам доступна броня Renegade в подарок; получить её можно в течение четырёх недель после релиза расширения.', 'Это крупное продолжение игры после запуска: оно меняет привычный ритм исследования Арракиса и добавляет отдельные задачи, связанные с холодом и ресурсами.'] },
    ],
  },
  {
    id: 'silksong-sea-of-sorrow',
    category: 'Анонсы',
    date: '27 ноября 2026',
    title: 'Sea of Sorrow — бесплатное расширение Silksong — выйдет 11 декабря',
    excerpt: 'Team Cherry назначила дату первого большого дополнения Hollow Knight: Silksong. Путешествие пройдёт над и под забытым океаном Фарлума.',
    image: '/images/news/silksong-sea-of-sorrow.svg',
    readTime: '3 минуты',
    sourceName: 'Официальный блог Team Cherry',
    sourceUrl: 'https://www.teamcherry.com.au/blog/its-cherry-time',
    sections: [
      { heading: 'Путешествие под водой', paragraphs: ['27 ноября Team Cherry объявила, что Sea of Sorrow выйдет 11 декабря и будет бесплатным для всех владельцев Hollow Knight: Silksong. В расширении Хорнет отправится над и под забытым океаном Фарлума.', 'Разработчики упомянули острова, форты и глубокие пещеры под водой, а также новых персонажей, боссов и музыку Кристофера Ларкина.'] },
      { heading: 'Почему за релизом стоит следить', paragraphs: ['Sea of Sorrow станет первым большим контентным расширением Silksong. Для игроков это повод вернуться в игру, а для тех, кто ещё не проходил её, — понятная дата, к которой можно завершить основное путешествие.', 'Пока студия не раскрывала полный список областей и противников, поэтому подробности о содержании дополнения ещё впереди.'] },
    ],
  },
  {
    id: 'path-of-exile-2-full-release',
    category: 'Релизы',
    date: '6 ноября 2026',
    title: 'Path of Exile 2 покинет ранний доступ 11 декабря и станет бесплатной',
    excerpt: 'Grinding Gear Games подтвердила дату версии 1.0. В день полного релиза экшен-RPG перейдёт на free-to-play модель.',
    image: '/images/news/path-of-exile-2.svg',
    readTime: '2 минуты',
    sourceName: 'Официальный сайт Path of Exile 2',
    sourceUrl: 'https://pathofexile2.com/fullrelease',
    sections: [
      { heading: 'Дата версии 1.0', paragraphs: ['Grinding Gear Games назначила полный релиз Path of Exile 2 на 11 декабря по тихоокеанскому времени. В этот день игра выйдет из раннего доступа и станет бесплатной.', 'Дата и условия запуска опубликованы на официальном сайте игры. Подробности о составе версии 1.0 разработчики раскрывали в рамках презентации ExileCon.'] },
      { heading: 'Что это значит для игроков', paragraphs: ['Текущая версия уже доступна в раннем доступе, а полный запуск должен открыть игру всем желающим без покупки доступа. Игрокам, которые следят за проектом, стоит учитывать переход к версии 1.0 и проверить официальные объявления ближе к релизу.', 'Время запуска указано по Pacific Time; расписание для конкретных регионов лучше уточнить в официальных каналах Grinding Gear Games.'] },
    ],
  },
];

export const GENRES = ['Все жанры', 'Экшен', 'Приключения', 'RPG', 'Стратегия', 'Гонки', 'Инди'];
export const PLATFORMS = ['Все платформы', 'PC', 'PS5', 'Xbox', 'Switch'];
