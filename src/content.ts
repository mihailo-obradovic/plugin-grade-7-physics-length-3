import type { PluginLocale, QuizQuestion } from './types';

export const QUESTIONS_BY_LOCALE: Record<
  PluginLocale,
  readonly QuizQuestion[]
> = {
  "en": [
    {
      "prompt": "Convert 250 cm to metres.",
      "choices": [
        "0.25 m",
        "2.5 m",
        "25 m",
        "250 m"
      ],
      "answerIndex": 1,
      "emoji": "📏"
    },
    {
      "prompt": "A race track is 5 km long. How many metres is that?",
      "choices": [
        "50 m",
        "500 m",
        "5,000 m",
        "50,000 m"
      ],
      "answerIndex": 2,
      "emoji": "🏁"
    },
    {
      "prompt": "How many centimetres are in 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3,000 cm",
        "0.3 cm"
      ],
      "answerIndex": 1,
      "emoji": "📐"
    },
    {
      "prompt": "Express 4,500 m in kilometres.",
      "choices": [
        "0.45 km",
        "4.5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1,
      "emoji": "🛣️"
    },
    {
      "prompt": "Convert 1,200 mm to metres.",
      "choices": [
        "0.12 m",
        "1.2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1,
      "emoji": "🧵"
    },
    {
      "prompt": "Which unit would you use to measure the length of a pencil?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 1,
      "emoji": "✏️"
    },
    {
      "prompt": "Which unit is best for measuring the distance between two cities?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 3,
      "emoji": "🏙️"
    },
    {
      "prompt": "Which unit would you use to measure the height of a classroom door?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 2,
      "emoji": "🚪"
    }
  ],
  "sr-latn": [
    {
      "prompt": "Pretvorite 250 cm u metre.",
      "choices": [
        "0,25 m",
        "2,5 m",
        "25 m",
        "250 m"
      ],
      "answerIndex": 1,
      "emoji": "📏"
    },
    {
      "prompt": "Trkačka staza duga je 5 km. Koliko je to metara?",
      "choices": [
        "50 m",
        "500 m",
        "5.000 m",
        "50.000 m"
      ],
      "answerIndex": 2,
      "emoji": "🏁"
    },
    {
      "prompt": "Koliko centimetara ima u 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3.000 cm",
        "0,3 cm"
      ],
      "answerIndex": 1,
      "emoji": "📐"
    },
    {
      "prompt": "Izrazite 4.500 m u kilometrima.",
      "choices": [
        "0,45 km",
        "4,5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1,
      "emoji": "🛣️"
    },
    {
      "prompt": "Pretvorite 1.200 mm u metre.",
      "choices": [
        "0,12 m",
        "1,2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1,
      "emoji": "🧵"
    },
    {
      "prompt": "Kojom jedinicom biste mjerili dužinu olovke?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 1,
      "emoji": "✏️"
    },
    {
      "prompt": "Koja je jedinica najbolja za mjerenje udaljenosti između dva grada?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 3,
      "emoji": "🏙️"
    },
    {
      "prompt": "Kojom jedinicom biste mjerili visinu vrata učionice?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 2,
      "emoji": "🚪"
    }
  ],
  "sr-cyrl": [
    {
      "prompt": "Претворите 250 cm у метре.",
      "choices": [
        "0,25 m",
        "2,5 m",
        "25 m",
        "250 m"
      ],
      "answerIndex": 1,
      "emoji": "📏"
    },
    {
      "prompt": "Тркачка стаза дуга је 5 km. Колико је то метара?",
      "choices": [
        "50 m",
        "500 m",
        "5.000 m",
        "50.000 m"
      ],
      "answerIndex": 2,
      "emoji": "🏁"
    },
    {
      "prompt": "Колико центиметара има у 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3.000 cm",
        "0,3 cm"
      ],
      "answerIndex": 1,
      "emoji": "📐"
    },
    {
      "prompt": "Изразите 4.500 m у километрима.",
      "choices": [
        "0,45 km",
        "4,5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1,
      "emoji": "🛣️"
    },
    {
      "prompt": "Претворите 1.200 mm у метре.",
      "choices": [
        "0,12 m",
        "1,2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1,
      "emoji": "🧵"
    },
    {
      "prompt": "Којом јединицом бисте мјерили дужину оловке?",
      "choices": [
        "милиметар (mm)",
        "центиметар (cm)",
        "метар (m)",
        "километар (km)"
      ],
      "answerIndex": 1,
      "emoji": "✏️"
    },
    {
      "prompt": "Која је јединица најбоља за мјерење удаљености између два града?",
      "choices": [
        "милиметар (mm)",
        "центиметар (cm)",
        "метар (m)",
        "километар (km)"
      ],
      "answerIndex": 3,
      "emoji": "🏙️"
    },
    {
      "prompt": "Којом јединицом бисте мјерили висину врата учионице?",
      "choices": [
        "милиметар (mm)",
        "центиметар (cm)",
        "метар (m)",
        "километар (km)"
      ],
      "answerIndex": 2,
      "emoji": "🚪"
    }
  ]
};
