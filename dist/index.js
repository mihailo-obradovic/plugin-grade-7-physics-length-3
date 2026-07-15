import { createRoot } from 'react-dom/client';
import { useState, useCallback, useSyncExternalStore } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';

// src/index.tsx

// src/content.ts
var QUESTIONS_BY_LOCALE = {
  "en": [
    {
      "prompt": "Convert 250 cm to metres.",
      "choices": [
        "0.25 m",
        "2.5 m",
        "25 m",
        "250 m"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "A race track is 5 km long. How many metres is that?",
      "choices": [
        "50 m",
        "500 m",
        "5,000 m",
        "50,000 m"
      ],
      "answerIndex": 2
    },
    {
      "prompt": "How many centimetres are in 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3,000 cm",
        "0.3 cm"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Express 4,500 m in kilometres.",
      "choices": [
        "0.45 km",
        "4.5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Convert 1,200 mm to metres.",
      "choices": [
        "0.12 m",
        "1.2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Which unit would you use to measure the length of a pencil?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Which unit is best for measuring the distance between two cities?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 3
    },
    {
      "prompt": "Which unit would you use to measure the height of a classroom door?",
      "choices": [
        "millimetre (mm)",
        "centimetre (cm)",
        "metre (m)",
        "kilometre (km)"
      ],
      "answerIndex": 2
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
      "answerIndex": 1
    },
    {
      "prompt": "Trka\u010Dka staza duga je 5 km. Koliko je to metara?",
      "choices": [
        "50 m",
        "500 m",
        "5.000 m",
        "50.000 m"
      ],
      "answerIndex": 2
    },
    {
      "prompt": "Koliko centimetara ima u 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3.000 cm",
        "0,3 cm"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Izrazite 4.500 m u kilometrima.",
      "choices": [
        "0,45 km",
        "4,5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Pretvorite 1.200 mm u metre.",
      "choices": [
        "0,12 m",
        "1,2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Kojom jedinicom biste mjerili du\u017Einu olovke?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "Koja je jedinica najbolja za mjerenje udaljenosti izme\u0111u dva grada?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 3
    },
    {
      "prompt": "Kojom jedinicom biste mjerili visinu vrata u\u010Dionice?",
      "choices": [
        "milimetar (mm)",
        "centimetar (cm)",
        "metar (m)",
        "kilometar (km)"
      ],
      "answerIndex": 2
    }
  ],
  "sr-cyrl": [
    {
      "prompt": "\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435 250 cm \u0443 \u043C\u0435\u0442\u0440\u0435.",
      "choices": [
        "0,25 m",
        "2,5 m",
        "25 m",
        "250 m"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "\u0422\u0440\u043A\u0430\u0447\u043A\u0430 \u0441\u0442\u0430\u0437\u0430 \u0434\u0443\u0433\u0430 \u0458\u0435 5 km. \u041A\u043E\u043B\u0438\u043A\u043E \u0458\u0435 \u0442\u043E \u043C\u0435\u0442\u0430\u0440\u0430?",
      "choices": [
        "50 m",
        "500 m",
        "5.000 m",
        "50.000 m"
      ],
      "answerIndex": 2
    },
    {
      "prompt": "\u041A\u043E\u043B\u0438\u043A\u043E \u0446\u0435\u043D\u0442\u0438\u043C\u0435\u0442\u0430\u0440\u0430 \u0438\u043C\u0430 \u0443 3 m?",
      "choices": [
        "30 cm",
        "300 cm",
        "3.000 cm",
        "0,3 cm"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "\u0418\u0437\u0440\u0430\u0437\u0438\u0442\u0435 4.500 m \u0443 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0438\u043C\u0430.",
      "choices": [
        "0,45 km",
        "4,5 km",
        "45 km",
        "450 km"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435 1.200 mm \u0443 \u043C\u0435\u0442\u0440\u0435.",
      "choices": [
        "0,12 m",
        "1,2 m",
        "12 m",
        "120 m"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "\u041A\u043E\u0458\u043E\u043C \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u043E\u043C \u0431\u0438\u0441\u0442\u0435 \u043C\u0458\u0435\u0440\u0438\u043B\u0438 \u0434\u0443\u0436\u0438\u043D\u0443 \u043E\u043B\u043E\u0432\u043A\u0435?",
      "choices": [
        "\u043C\u0438\u043B\u0438\u043C\u0435\u0442\u0430\u0440 (mm)",
        "\u0446\u0435\u043D\u0442\u0438\u043C\u0435\u0442\u0430\u0440 (cm)",
        "\u043C\u0435\u0442\u0430\u0440 (m)",
        "\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0430\u0440 (km)"
      ],
      "answerIndex": 1
    },
    {
      "prompt": "\u041A\u043E\u0458\u0430 \u0458\u0435 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0430 \u043D\u0430\u0458\u0431\u043E\u0459\u0430 \u0437\u0430 \u043C\u0458\u0435\u0440\u0435\u045A\u0435 \u0443\u0434\u0430\u0459\u0435\u043D\u043E\u0441\u0442\u0438 \u0438\u0437\u043C\u0435\u0452\u0443 \u0434\u0432\u0430 \u0433\u0440\u0430\u0434\u0430?",
      "choices": [
        "\u043C\u0438\u043B\u0438\u043C\u0435\u0442\u0430\u0440 (mm)",
        "\u0446\u0435\u043D\u0442\u0438\u043C\u0435\u0442\u0430\u0440 (cm)",
        "\u043C\u0435\u0442\u0430\u0440 (m)",
        "\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0430\u0440 (km)"
      ],
      "answerIndex": 3
    },
    {
      "prompt": "\u041A\u043E\u0458\u043E\u043C \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u043E\u043C \u0431\u0438\u0441\u0442\u0435 \u043C\u0458\u0435\u0440\u0438\u043B\u0438 \u0432\u0438\u0441\u0438\u043D\u0443 \u0432\u0440\u0430\u0442\u0430 \u0443\u0447\u0438\u043E\u043D\u0438\u0446\u0435?",
      "choices": [
        "\u043C\u0438\u043B\u0438\u043C\u0435\u0442\u0430\u0440 (mm)",
        "\u0446\u0435\u043D\u0442\u0438\u043C\u0435\u0442\u0430\u0440 (cm)",
        "\u043C\u0435\u0442\u0430\u0440 (m)",
        "\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0430\u0440 (km)"
      ],
      "answerIndex": 2
    }
  ]
};

// src/i18n/messages/en.json
var en_default = {
  title: "Length Unit Conversions",
  intro: "Answer all {count} questions, then submit to check your work.",
  submit: "Submit answers",
  progress: "{answered}/{total} answered",
  result: "You scored {score} out of {total}."
};

// src/i18n/messages/sr-cyrl.json
var sr_cyrl_default = {
  title: "\u041F\u0440\u0435\u0442\u0432\u0430\u0440\u0430\u045A\u0435 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0430 \u0434\u0443\u0436\u0438\u043D\u0435",
  intro: "\u041E\u0434\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u0438\u0445 {count} \u043F\u0438\u0442\u0430\u045A\u0430, \u043F\u0430 \u043F\u043E\u0448\u0430\u0459\u0438\u0442\u0435 \u043E\u0434\u0433\u043E\u0432\u043E\u0440\u0435.",
  submit: "\u041F\u043E\u0448\u0430\u0459\u0438 \u043E\u0434\u0433\u043E\u0432\u043E\u0440\u0435",
  progress: "{answered}/{total} \u043E\u0434\u0433\u043E\u0432\u043E\u0440\u0435\u043D\u043E",
  result: "\u041E\u0441\u0432\u043E\u0458\u0438\u043B\u0438 \u0441\u0442\u0435 {score} \u043E\u0434 {total} \u0431\u043E\u0434\u043E\u0432\u0430."
};

// src/i18n/messages/sr-latn.json
var sr_latn_default = {
  title: "Pretvaranje jedinica du\u017Eine",
  intro: "Odgovorite na svih {count} pitanja, pa po\u0161aljite odgovore.",
  submit: "Po\u0161alji odgovore",
  progress: "{answered}/{total} odgovoreno",
  result: "Osvojili ste {score} od {total} bodova."
};

// src/i18n/messages.ts
var pluginMessages = {
  en: en_default,
  "sr-latn": sr_latn_default,
  "sr-cyrl": sr_cyrl_default
};

// src/i18n/usePluginTranslations.ts
function formatMessage(template, values) {
  if (!values) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    const value = values[key];
    return value === void 0 ? `{${key}}` : String(value);
  });
}
function usePluginLocale(i18n) {
  return useSyncExternalStore(i18n.subscribe, i18n.getLocale, i18n.getLocale);
}
function usePluginTranslations(i18n) {
  const locale = usePluginLocale(i18n);
  const catalog = pluginMessages[locale];
  return useCallback(
    (key, values) => formatMessage(catalog[key], values),
    [catalog]
  );
}
function QuizApp({ context }) {
  const t = usePluginTranslations(context.i18n);
  const locale = usePluginLocale(context.i18n);
  const questions = QUESTIONS_BY_LOCALE[locale];
  const [selections, setSelections] = useState(
    () => Object.fromEntries(questions.map((_, index) => [index, null]))
  );
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const answeredCount = questions.filter(
    (_, index) => selections[index] !== null
  ).length;
  const allAnswered = answeredCount === questions.length;
  function handleSelect(questionIndex, choiceIndex) {
    if (submitted) {
      return;
    }
    setSelections((current) => ({
      ...current,
      [questionIndex]: choiceIndex
    }));
  }
  function handleSubmit() {
    if (!allAnswered || submitted) {
      return;
    }
    const nextScore = questions.reduce((total, question, index) => {
      if (selections[index] === question.answerIndex) {
        return total + 1;
      }
      return total;
    }, 0);
    setScore(nextScore);
    setSubmitted(true);
    context.reportProgress({
      score: nextScore,
      completed: true
    });
  }
  return /* @__PURE__ */ jsxs("div", { className: "pl-g7-physics-length-3-root", children: [
    /* @__PURE__ */ jsx("h2", { className: "pl-g7-physics-length-3-title", children: t("title") }),
    /* @__PURE__ */ jsx("p", { className: "pl-g7-physics-length-3-intro", children: t("intro", { count: questions.length }) }),
    questions.map((question, questionIndex) => /* @__PURE__ */ jsxs(
      "section",
      {
        className: "pl-g7-physics-length-3-question",
        "aria-labelledby": `pl-g7-physics-length-3-q${questionIndex}-title`,
        children: [
          /* @__PURE__ */ jsx(
            "h3",
            {
              id: `pl-g7-physics-length-3-q${questionIndex}-title`,
              className: "pl-g7-physics-length-3-question-title",
              children: question.prompt
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "pl-g7-physics-length-3-options",
              role: "group",
              "aria-label": question.prompt,
              children: question.choices.map((choice, choiceIndex) => /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "pl-g7-physics-length-3-option",
                  "data-selected": selections[questionIndex] === choiceIndex,
                  "aria-pressed": selections[questionIndex] === choiceIndex,
                  onClick: () => handleSelect(questionIndex, choiceIndex),
                  children: choice
                },
                choiceIndex
              ))
            }
          )
        ]
      },
      questionIndex
    )),
    /* @__PURE__ */ jsxs("div", { className: "pl-g7-physics-length-3-actions", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "pl-g7-physics-length-3-submit",
          disabled: !allAnswered || submitted,
          onClick: handleSubmit,
          children: t("submit")
        }
      ),
      !allAnswered && !submitted ? /* @__PURE__ */ jsx("p", { className: "pl-g7-physics-length-3-intro", children: t("progress", {
        answered: answeredCount,
        total: questions.length
      }) }) : null
    ] }),
    submitted && score !== null ? /* @__PURE__ */ jsx("p", { className: "pl-g7-physics-length-3-result", children: t("result", { score, total: questions.length }) }) : null
  ] });
}
var roots = /* @__PURE__ */ new WeakMap();
function mount(root, context) {
  const reactRoot = createRoot(root);
  roots.set(root, reactRoot);
  reactRoot.render(/* @__PURE__ */ jsx(QuizApp, { context }));
  return () => {
    reactRoot.unmount();
    roots.delete(root);
  };
}

export { mount };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map